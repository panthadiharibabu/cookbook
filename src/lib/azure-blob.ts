import { BlobServiceClient } from '@azure/storage-blob';

export interface BlobConfig {
    connectionString?: string;
    accountName?: string;
    accountKey?: string;
    containerName: string;
}

export class AzureBlobService {
    private blobServiceClient: BlobServiceClient;
    private containerName: string;

    constructor(config: BlobConfig) {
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

    async getDocumentContent(blobName: string): Promise<string> {
        try {
            const containerClient = this.blobServiceClient.getContainerClient(
                this.containerName
            );
            const blobClient = containerClient.getBlobClient(blobName);

            const downloadResponse = await blobClient.download();
            const downloaded = await this.streamToString(
                downloadResponse.readableStreamBody!
            );

            return downloaded;
        } catch (error) {
            console.error(`Error fetching blob ${blobName}:`, error);
            throw error;
        }
    }

    async listDocuments(prefix?: string): Promise<string[]> {
        try {
            const containerClient = this.blobServiceClient.getContainerClient(
                this.containerName
            );
            const blobNames: string[] = [];

            for await (const blob of containerClient.listBlobsFlat({
                prefix,
            })) {
                if (blob.name.endsWith('.md') || blob.name.endsWith('.mdoc')) {
                    blobNames.push(blob.name);
                }
            }

            return blobNames;
        } catch (error) {
            console.error('Error listing blobs:', error);
            throw error;
        }
    }

    async documentExists(blobName: string): Promise<boolean> {
        try {
            const containerClient = this.blobServiceClient.getContainerClient(
                this.containerName
            );
            const blobClient = containerClient.getBlobClient(blobName);

            return await blobClient.exists();
        } catch (error) {
            console.error(`Error checking if blob ${blobName} exists:`, error);
            return false;
        }
    }

    private async streamToString(
        readableStream: NodeJS.ReadableStream
    ): Promise<string> {
        return new Promise((resolve, reject) => {
            const chunks: Buffer[] = [];
            readableStream.on('data', data => {
                chunks.push(data instanceof Buffer ? data : Buffer.from(data));
            });
            readableStream.on('end', () => {
                resolve(Buffer.concat(chunks).toString());
            });
            readableStream.on('error', reject);
        });
    }
}

// Singleton instance
let azureBlobService: AzureBlobService | null = null;

export function getAzureBlobService(): AzureBlobService {
    if (!azureBlobService) {
        const config: BlobConfig = {
            connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING,
            accountName: process.env.AZURE_STORAGE_ACCOUNT_NAME,
            accountKey: process.env.AZURE_STORAGE_ACCOUNT_KEY,
            containerName: process.env.AZURE_STORAGE_CONTAINER_NAME || 'docs',
        };

        azureBlobService = new AzureBlobService(config);
    }

    return azureBlobService;
}
