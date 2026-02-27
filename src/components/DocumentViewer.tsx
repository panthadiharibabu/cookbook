import React from 'react';
import { ParsedDocument } from '@/lib/markdoc';
import { Callout, Figure, Heading, Link } from '@/components/markdoc';
import * as Markdoc from '@markdoc/markdoc';

interface DocumentViewerProps {
    document: ParsedDocument;
    showMetadata?: boolean;
}

const components = {
    Callout,
    Figure,
    Heading,
    Link,
};

export function DocumentViewer({
    document,
    showMetadata = true,
}: DocumentViewerProps) {
    return (
        <div className="max-w-4xl mx-auto p-6">
            {showMetadata && document.metadata && (
                <DocumentMetadata metadata={document.metadata} />
            )}

            <article className="prose prose-lg max-w-none">
                {Markdoc.renderers.react(document.content, React, {
                    components,
                })}
            </article>
        </div>
    );
}

interface DocumentMetadataProps {
    metadata: any;
}

function DocumentMetadata({ metadata }: DocumentMetadataProps) {
    return (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {metadata.title && (
                    <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                            Title
                        </h3>
                        <p className="mt-1 text-lg font-semibold text-gray-900">
                            {metadata.title}
                        </p>
                    </div>
                )}

                {metadata.author && (
                    <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                            Author
                        </h3>
                        <p className="mt-1 text-gray-900">{metadata.author}</p>
                    </div>
                )}

                {metadata.date && (
                    <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                            Date
                        </h3>
                        <p className="mt-1 text-gray-900">
                            {new Date(metadata.date).toLocaleDateString()}
                        </p>
                    </div>
                )}

                {metadata.category && (
                    <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                            Category
                        </h3>
                        <p className="mt-1 text-gray-900">
                            {metadata.category}
                        </p>
                    </div>
                )}
            </div>

            {metadata.description && (
                <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                        Description
                    </h3>
                    <p className="mt-1 text-gray-700">{metadata.description}</p>
                </div>
            )}

            {metadata.tags && metadata.tags.length > 0 && (
                <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {metadata.tags.map((tag: string) => (
                            <span
                                key={tag}
                                className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
