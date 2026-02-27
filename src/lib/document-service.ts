import { getLocalDocumentService } from './local-document-service';
import { type ParsedDocument, type DocumentMetadata } from './markdoc';

export interface DocumentInfo {
    path: string;
    metadata: DocumentMetadata;
    lastModified?: Date;
}

export class DocumentService {
    private localDocumentService = getLocalDocumentService();

    async getDocument(path: string): Promise<ParsedDocument | null> {
        return this.localDocumentService.getDocument(path);
    }

    async listDocuments(prefix?: string): Promise<DocumentInfo[]> {
        return this.localDocumentService.listDocuments(prefix);
    }

    async searchDocuments(
        query: string,
        prefix?: string
    ): Promise<DocumentInfo[]> {
        return this.localDocumentService.searchDocuments(query, prefix);
    }

    async getDocumentsByCategory(category: string): Promise<DocumentInfo[]> {
        return this.localDocumentService.getDocumentsByCategory(category);
    }

    async getDocumentsByTag(tag: string): Promise<DocumentInfo[]> {
        return this.localDocumentService.getDocumentsByTag(tag);
    }

    async documentExists(path: string): Promise<boolean> {
        return this.localDocumentService.documentExists(path);
    }
}

// Singleton instance
let documentService: DocumentService | null = null;

export function getDocumentService(): DocumentService {
    if (!documentService) {
        documentService = new DocumentService();
    }
    return documentService;
}
