import { promises as fs } from 'fs';
import path from 'path';
import {
    getMarkdocService,
    type ParsedDocument,
    type DocumentMetadata,
} from './markdoc';

export interface DocumentInfo {
    path: string;
    metadata: DocumentMetadata;
    lastModified?: Date;
}

export class LocalDocumentService {
    private markdocService = getMarkdocService();
    private documentsPath = path.join(process.cwd(), 'src', 'documents');
    private publicDocumentsPath = path.join(
        process.cwd(),
        'public',
        'documents'
    );

    constructor() {
        // Constructor can be used for initialization if needed
    }

    private async getAccessibleDocumentsPath(): Promise<string> {
        console.log('Checking document paths:', {
            primary: this.documentsPath,
            fallback: this.publicDocumentsPath,
            cwd: process.cwd(),
        });

        // Try primary path first
        try {
            await fs.access(this.documentsPath);
            console.log('Using primary documents path:', this.documentsPath);
            return this.documentsPath;
        } catch (error) {
            console.log(
                'Primary documents path not accessible, trying fallback...'
            );
            try {
                await fs.access(this.publicDocumentsPath);
                console.log(
                    'Using fallback documents path:',
                    this.publicDocumentsPath
                );
                return this.publicDocumentsPath;
            } catch (fallbackError) {
                console.error('Documents directory not accessible:', {
                    primary: this.documentsPath,
                    fallback: this.publicDocumentsPath,
                    primaryError: error,
                    fallbackError: fallbackError,
                });
                throw new Error('No accessible documents directory found');
            }
        }
    }

    async getDocument(filePath: string): Promise<ParsedDocument | null> {
        try {
            const documentsPath = await this.getAccessibleDocumentsPath();
            const fullPath = path.join(documentsPath, filePath);
            const content = await fs.readFile(fullPath, 'utf-8');
            return this.markdocService.parseDocument(content);
        } catch (error) {
            console.error(`Error fetching document ${filePath}:`, error);
            return null;
        }
    }

    async listDocuments(prefix?: string): Promise<DocumentInfo[]> {
        try {
            const documentsPath = await this.getAccessibleDocumentsPath();

            const documents: DocumentInfo[] = [];

            // Read all .md files from documents directory
            const files = await this.getAllMarkdownFiles(documentsPath, prefix);

            // Fetch metadata for each document
            for (const filePath of files) {
                try {
                    const fullPath = path.join(documentsPath, filePath);
                    const content = await fs.readFile(fullPath, 'utf-8');
                    const parsed = this.markdocService.parseDocument(content);
                    const stats = await fs.stat(fullPath);

                    documents.push({
                        path: filePath,
                        metadata: parsed.metadata,
                        lastModified: stats.mtime,
                    });
                } catch (error) {
                    console.error(`Error parsing document ${filePath}:`, error);
                    // Still include the document with minimal metadata
                    documents.push({
                        path: filePath,
                        metadata: {
                            title: path
                                .basename(filePath, path.extname(filePath))
                                .replace(/[-_]/g, ' '),
                        },
                    });
                }
            }

            return documents.sort((a, b) => {
                // Sort by title or path
                const titleA = a.metadata.title || a.path;
                const titleB = b.metadata.title || b.path;
                return titleA.localeCompare(titleB);
            });
        } catch (error) {
            console.error('Error listing documents:', error);
            return [];
        }
    }

    private async getAllMarkdownFiles(
        dir: string,
        prefix?: string,
        baseDir?: string
    ): Promise<string[]> {
        const files: string[] = [];
        const actualBaseDir = baseDir || dir;

        try {
            const entries = await fs.readdir(dir, { withFileTypes: true });

            for (const entry of entries) {
                const fullPath = path.join(dir, entry.name);
                const relativePath = path.relative(actualBaseDir, fullPath);

                if (entry.isDirectory()) {
                    // Recursively search subdirectories
                    const subFiles = await this.getAllMarkdownFiles(
                        fullPath,
                        prefix,
                        actualBaseDir
                    );
                    files.push(...subFiles);
                } else if (
                    entry.isFile() &&
                    (entry.name.endsWith('.md') || entry.name.endsWith('.mdoc'))
                ) {
                    // Check if file matches prefix filter
                    if (!prefix || relativePath.startsWith(prefix)) {
                        files.push(relativePath.replace(/\\/g, '/'));
                    }
                }
            }
        } catch (error) {
            console.error(`Error reading directory ${dir}:`, error);
        }

        return files;
    }

    async searchDocuments(
        query: string,
        prefix?: string
    ): Promise<DocumentInfo[]> {
        const documents = await this.listDocuments(prefix);
        const searchTerm = query.toLowerCase();

        return documents.filter(doc => {
            const title = doc.metadata.title?.toLowerCase() || '';
            const description = doc.metadata.description?.toLowerCase() || '';
            const tags = doc.metadata.tags?.join(' ').toLowerCase() || '';
            const category = doc.metadata.category?.toLowerCase() || '';

            return (
                title.includes(searchTerm) ||
                description.includes(searchTerm) ||
                tags.includes(searchTerm) ||
                category.includes(searchTerm) ||
                doc.path.toLowerCase().includes(searchTerm)
            );
        });
    }

    async getDocumentsByCategory(category: string): Promise<DocumentInfo[]> {
        const documents = await this.listDocuments();
        return documents.filter(
            doc =>
                doc.metadata.category?.toLowerCase() === category.toLowerCase()
        );
    }

    async getDocumentsByTag(tag: string): Promise<DocumentInfo[]> {
        const documents = await this.listDocuments();
        return documents.filter(doc =>
            doc.metadata.tags?.some(t => t.toLowerCase() === tag.toLowerCase())
        );
    }

    async documentExists(filePath: string): Promise<boolean> {
        try {
            const fullPath = path.join(this.documentsPath, filePath);
            await fs.access(fullPath);
            return true;
        } catch {
            return false;
        }
    }
}

// Singleton instance
let localDocumentService: LocalDocumentService | null = null;

export function getLocalDocumentService(): LocalDocumentService {
    if (!localDocumentService) {
        localDocumentService = new LocalDocumentService();
    }
    return localDocumentService;
}
