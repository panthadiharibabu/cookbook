'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DocumentInfo } from '@/lib/document-service';

interface SidebarProps {
    documents?: DocumentInfo[];
}

export function Sidebar({ documents = [] }: SidebarProps) {
    const [showEditor, setShowEditor] = useState(false);
    const [expandedCategories, setExpandedCategories] = useState<
        Record<string, boolean>
    >({});
    const pathname = usePathname();

    useEffect(() => {
        // Check if we're in development mode client-side
        setShowEditor(
            process.env.NODE_ENV === 'development' || !process.env.NODE_ENV
        );
    }, []);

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

    const toggleCategory = (category: string) => {
        setExpandedCategories(prev => ({
            ...prev,
            [category]: !prev[category],
        }));
    };

    return (
        <div className="w-80 bg-white shadow-lg border-r border-gray-200 h-screen flex flex-col">
            {/* Logo Section */}
            <div className="p-6 border-b border-gray-200">
                <Link href="/" className="flex items-center space-x-3">
                    <img
                        src="https://cookbookdev.blob.core.windows.net/cookbook/1753779464174-AgenThink-logo.png"
                        alt="Documentation Hub Logo"
                        className="w-100  rounded-lg object-contain"
                    />
                </Link>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">
                        Documentation Hub
                    </h1>
                    <p className="text-sm text-gray-500">Knowledge Base</p>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto">
                <nav className="p-4 space-y-2">
                    {/* Main Navigation */}
                    <div className="mb-6">
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                            Navigation
                        </h3>
                        <div className="space-y-1">
                            <Link
                                href="/"
                                className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                    pathname === '/'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                🏠 Home
                            </Link>
                            <Link
                                href="/docs"
                                className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                    pathname === '/docs'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                📄 All Docs
                            </Link>
                            <Link
                                href="/search"
                                className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                                    pathname === '/search'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                🔍 Search
                            </Link>
                            {showEditor && (
                                <>
                                    <Link
                                        href="/editor"
                                        className="flex items-center px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                                    >
                                        📝 Create Doc
                                    </Link>
                                    <Link
                                        href="/media"
                                        className="flex items-center px-3 py-2 text-sm font-medium text-purple-700 hover:bg-purple-50 rounded-lg transition-colors"
                                    >
                                        📷 Media
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Document Categories */}
                    {Object.keys(groupedDocs).length > 0 && (
                        <div>
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                Categories
                            </h3>
                            <div className="space-y-1">
                                {Object.entries(groupedDocs).map(
                                    ([category, docs]) => (
                                        <div key={category}>
                                            <button
                                                onClick={() =>
                                                    toggleCategory(category)
                                                }
                                                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                                            >
                                                <span className="flex items-center">
                                                    📁 {category}
                                                    <span className="ml-2 text-xs text-gray-500">
                                                        ({docs.length})
                                                    </span>
                                                </span>
                                                <span
                                                    className={`transform transition-transform ${
                                                        expandedCategories[
                                                            category
                                                        ]
                                                            ? 'rotate-90'
                                                            : ''
                                                    }`}
                                                >
                                                    ▶
                                                </span>
                                            </button>
                                            {expandedCategories[category] && (
                                                <div className="ml-4 mt-1 space-y-1">
                                                    {docs.map(doc => {
                                                        // Convert path to slug (remove .md and replace / with --)
                                                        const slug = doc.path
                                                            .replace(
                                                                /\.md$/,
                                                                ''
                                                            )
                                                            .replace(
                                                                /\//g,
                                                                '--'
                                                            );
                                                        return (
                                                            <Link
                                                                key={doc.path}
                                                                href={`/docs/${slug}`}
                                                                className="block px-3 py-1 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                            >
                                                                {doc.metadata
                                                                    .title ||
                                                                    doc.path
                                                                        .replace(
                                                                            /\.md$/,
                                                                            ''
                                                                        )
                                                                        .split(
                                                                            '/'
                                                                        )
                                                                        .pop()}
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    )}
                </nav>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                    Documentation System v1.0
                </p>
            </div>
        </div>
    );
}
