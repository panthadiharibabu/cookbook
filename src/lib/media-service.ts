import { BlobServiceClient, ContainerClient } from '@azure/storage-blob';

export interface MediaConfig {
    connectionString?: string;
    accountName?: string;
    accountKey?: string;
    containerName: string;
}

export interface UploadedMedia {
    fileName: string;
    url: string;
    size: number;
    contentType: string;
    uploadDate: Date;
}

export class MediaService {
    private blobServiceClient: BlobServiceClient;
    private containerName: string;

    constructor(config: MediaConfig) {
        this.containerName = config.containerName;

        if (config.connectionString) {
            this.blobServiceClient = BlobServiceClient.fromConnectionString(
                config.connectionString
            );
        } else if (config.accountName && config.accountKey) {
            const connectionString = `DefaultEndpointsProtocol=https;AccountName=${config.accountName};AccountKey=${config.accountKey};EndpointSuffix=core.windows.net`;
            this.blobServiceClient =
                BlobServiceClient.fromConnectionString(connectionString);
        } else {
            throw new Error(
                'Either connectionString or both accountName and accountKey must be provided'
            );
        }
    }

    async uploadMedia(file: File, subfolder?: string): Promise<UploadedMedia> {
        try {
            const containerClient = this.blobServiceClient.getContainerClient(
                this.containerName
            );

            // Ensure container exists
            await containerClient.createIfNotExists({ access: 'blob' });

            // Generate unique filename
            const timestamp = Date.now();
            const fileExtension = file.name.split('.').pop();
            const fileName = `${subfolder ? subfolder + '/' : ''}${timestamp}-${file.name}`;

            const blobClient = containerClient.getBlockBlobClient(fileName);

            // Upload file
            const arrayBuffer = await file.arrayBuffer();
            const uploadResponse = await blobClient.upload(
                arrayBuffer,
                arrayBuffer.byteLength,
                {
                    blobHTTPHeaders: {
                        blobContentType: file.type,
                    },
                }
            );

            return {
                fileName,
                url: blobClient.url,
                size: file.size,
                contentType: file.type,
                uploadDate: new Date(),
            };
        } catch (error) {
            console.error('Error uploading media:', error);
            throw error;
        }
    }

    async deleteMedia(fileName: string): Promise<boolean> {
        try {
            const containerClient = this.blobServiceClient.getContainerClient(
                this.containerName
            );
            const blobClient = containerClient.getBlobClient(fileName);

            const deleteResponse = await blobClient.deleteIfExists();
            return deleteResponse.succeeded;
        } catch (error) {
            console.error(`Error deleting media ${fileName}:`, error);
            return false;
        }
    }

    async listMedia(prefix?: string): Promise<UploadedMedia[]> {
        try {
            const containerClient = this.blobServiceClient.getContainerClient(
                this.containerName
            );
            const mediaList: UploadedMedia[] = [];

            for await (const blob of containerClient.listBlobsFlat({
                prefix,
            })) {
                const blobClient = containerClient.getBlobClient(blob.name);

                mediaList.push({
                    fileName: blob.name,
                    url: blobClient.url,
                    size: blob.properties.contentLength || 0,
                    contentType:
                        blob.properties.contentType ||
                        'application/octet-stream',
                    uploadDate: blob.properties.lastModified || new Date(),
                });
            }

            return mediaList.sort(
                (a, b) => b.uploadDate.getTime() - a.uploadDate.getTime()
            );
        } catch (error) {
            console.error('Error listing media:', error);
            return [];
        }
    }

    async getMediaUrl(fileName: string): Promise<string> {
        const containerClient = this.blobServiceClient.getContainerClient(
            this.containerName
        );
        const blobClient = containerClient.getBlobClient(fileName);
        return blobClient.url;
    }

    async mediaExists(fileName: string): Promise<boolean> {
        try {
            const containerClient = this.blobServiceClient.getContainerClient(
                this.containerName
            );
            const blobClient = containerClient.getBlobClient(fileName);

            return await blobClient.exists();
        } catch (error) {
            console.error(`Error checking if media ${fileName} exists:`, error);
            return false;
        }
    }
}

// Singleton instance
let mediaService: MediaService | null = null;

export function getMediaService(): MediaService {
    if (!mediaService) {
        const config: MediaConfig = {
            connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING,
            accountName: process.env.AZURE_STORAGE_ACCOUNT_NAME,
            accountKey: process.env.AZURE_STORAGE_ACCOUNT_KEY,
            containerName:
                process.env.AZURE_STORAGE_MEDIA_CONTAINER_NAME || 'media',
        };

        mediaService = new MediaService(config);
    }

    return mediaService;
}
