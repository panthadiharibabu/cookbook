import React from 'react';
import Link from 'next/link';
import { DocumentInfo } from '@/lib/document-service';

interface DocumentListProps {
    documents: DocumentInfo[];
    title?: string;
}

export function DocumentList({
    documents,
    title = 'Documentation',
}: DocumentListProps) {
    if (documents.length === 0) {
        return (
            <div className="text-center py-8">
                <p className="text-gray-500">No documents found.</p>
            </div>
        );
    }

    // Group documents by category
    const groupedDocs = documents.reduce(
        (acc, doc) => {
            const category = doc.metadata.category || 'Uncategorized';
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(doc);
            return acc;
        },
        {} as Record<string, DocumentInfo[]>
    );

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>

            {Object.entries(groupedDocs).map(([category, docs]) => (
                <div key={category} className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
                        {category}
                    </h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {docs.map(doc => (
                            <DocumentCard key={doc.path} document={doc} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

interface DocumentCardProps {
    document: DocumentInfo;
}

function DocumentCard({ document }: DocumentCardProps) {
    const slug = document.path.replace(/\.(md|mdoc)$/, '').replace(/\//g, '--');

    return (
        <Link href={`/docs/${slug}`} className="block">
            <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200 h-full">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {document.metadata.title ||
                        document.path
                            .split('/')
                            .pop()
                            ?.replace(/\.(md|mdoc)$/, '')}
                </h3>

                {document.metadata.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                        {document.metadata.description}
                    </p>
                )}

                <div className="flex flex-wrap gap-2 mb-3">
                    {document.metadata.tags?.slice(0, 3).map(tag => (
                        <span
                            key={tag}
                            className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex justify-between items-center text-xs text-gray-500">
                    {document.metadata.author && (
                        <span>By {document.metadata.author}</span>
                    )}
                    {document.metadata.date && (
                        <span>
                            {new Date(
                                document.metadata.date
                            ).toLocaleDateString()}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
