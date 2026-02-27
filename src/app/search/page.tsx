import Link from 'next/link';
import { getDocumentService, type DocumentInfo } from '@/lib/document-service';
import { DocumentList } from '@/components/DocumentList';
import { Sidebar } from '@/components/Sidebar';
import React from 'react';

interface SearchPageProps {
    searchParams: Promise<{ q?: string; category?: string; tag?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { q, category, tag } = await searchParams;

    let documents: DocumentInfo[] = [];
    let allDocuments: DocumentInfo[] = [];
    let error: string | null = null;
    let searchTitle = 'Search Results';

    try {
        const documentService = getDocumentService();

        // Get all documents for the sidebar
        allDocuments = await documentService.listDocuments();

        if (q) {
            documents = await documentService.searchDocuments(q);
            searchTitle = `Search Results for "${q}"`;
        } else if (category) {
            documents = await documentService.getDocumentsByCategory(category);
            searchTitle = `Documents in "${category}"`;
        } else if (tag) {
            documents = await documentService.getDocumentsByTag(tag);
            searchTitle = `Documents tagged with "${tag}"`;
        } else {
            documents = allDocuments;
            searchTitle = 'All Documents';
        }
    } catch (err) {
        error =
            err instanceof Error ? err.message : 'An unexpected error occurred';
        console.error('Error loading documents:', err);
    }

    const renderSearchForm = () => (
        <div className="mb-8">
            <form method="GET" className="max-w-2xl mx-auto">
                <div className="flex gap-4">
                    <input
                        type="text"
                        name="q"
                        defaultValue={q || ''}
                        placeholder="Search documentation..."
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                        type="submit"
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Search
                    </button>
                </div>
            </form>
        </div>
    );

    const renderErrorState = () => (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-center">
                <span className="text-red-500 mr-2">⚠️</span>
                <div>
                    <h3 className="text-red-800 font-semibold">
                        Error Loading Documents
                    </h3>
                    <p className="text-red-700 mt-1">{error}</p>
                </div>
            </div>
        </div>
    );

    const renderEmptyState = () => {
        if (!q && !category && !tag) {
            return (
                <div className="text-center py-12">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Welcome to Documentation Search
                    </h3>
                    <p className="text-gray-600">
                        Use the search bar above to find documents, or browse by
                        category and tags in the sidebar.
                    </p>
                </div>
            );
        }

        return (
            <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No documents found
                </h3>
                <p className="text-gray-600 mb-4">
                    Try adjusting your search terms or browse all documents.
                </p>
                <Link
                    href="/search"
                    className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    View All Documents
                </Link>
            </div>
        );
    };

    const renderResults = () => (
        <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
                {searchTitle}
            </h2>
            {(q || category || tag) && (
                <p className="text-gray-600 mb-6">
                    Found {documents.length} document
                    {documents.length !== 1 ? 's' : ''}
                </p>
            )}

            {documents.length > 0 ? (
                <DocumentList documents={documents} title="" />
            ) : (
                renderEmptyState()
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <Sidebar documents={allDocuments} />

            {/* Main Content */}
            <main className="flex-1">
                {/* Top Navigation Bar */}
                <div className="bg-white border-b border-gray-200 p-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Search Documentation
                        </h1>
                    </div>
                </div>

                <div className="p-8">
                    {/* Search Form */}
                    {renderSearchForm()}

                    {/* Error State */}
                    {error && renderErrorState()}

                    {/* Results */}
                    {!error && renderResults()}
                </div>
            </main>
        </div>
    );
}
