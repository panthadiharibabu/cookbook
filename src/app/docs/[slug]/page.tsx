import { notFound } from 'next/navigation';
import { getDocumentService, type DocumentInfo } from '@/lib/document-service';
import { DocumentViewer } from '@/components/DocumentViewer';
import { Sidebar } from '@/components/Sidebar';
import Link from 'next/link';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function DocumentPage({ params }: PageProps) {
    const { slug } = await params;

    // Convert slug back to file path
    const filePath = slug.replace(/--/g, '/') + '.md';

    const documentService = getDocumentService();
    const document = await documentService.getDocument(filePath);

    // Get all documents for the sidebar
    let allDocuments: DocumentInfo[] = [];
    try {
        allDocuments = await documentService.listDocuments();
    } catch (err) {
        console.error('Error loading documents for sidebar:', err);
    }

    if (!document) {
        notFound();
    }

    const isDevelopment =
        process.env.NODE_ENV === 'development' || !process.env.NODE_ENV;

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <Sidebar documents={allDocuments} />

            {/* Main Content */}
            <main className="flex-1">
                {/* Top Navigation Bar */}
                <div className="bg-white border-b border-gray-200 p-4">
                    <div className="flex justify-between items-center">
                        <Link
                            href="/docs"
                            className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                        >
                            ← Back to All Docs
                        </Link>
                        {isDevelopment && (
                            <Link
                                href={`/editor?edit=${encodeURIComponent(filePath)}`}
                                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm font-medium"
                            >
                                ✏️ Edit Document
                            </Link>
                        )}
                    </div>
                </div>

                {/* Document Content */}
                <div className="p-8">
                    <DocumentViewer document={document} />
                </div>
            </main>
        </div>
    );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps) {
    const { slug } = await params;
    const filePath = slug.replace(/--/g, '/') + '.md';

    try {
        const documentService = getDocumentService();
        const document = await documentService.getDocument(filePath);

        if (!document) {
            return {
                title: 'Document Not Found',
            };
        }

        return {
            title: document.metadata.title || 'Documentation',
            description: document.metadata.description,
            authors: document.metadata.author
                ? [{ name: document.metadata.author }]
                : undefined,
        };
    } catch (error) {
        return {
            title: 'Documentation',
        };
    }
}
