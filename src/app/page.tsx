import Link from 'next/link';
import { getDocumentService, type DocumentInfo } from '@/lib/document-service';
import { DocumentList } from '@/components/DocumentList';
import { Sidebar } from '@/components/Sidebar';

export default async function Home() {
    let documents: DocumentInfo[] = [];
    let error = null;

    try {
        const documentService = getDocumentService();
        documents = await documentService.listDocuments();
    } catch (err) {
        error = err;
        console.error('Error loading documents:', err);
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <Sidebar documents={documents} />

            {/* Main Content */}
            <main className="flex-1">
                <div className="p-8">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Welcome to Your Documentation Portal
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Access comprehensive documentation stored locally,
                            rendered beautifully with Markdoc, and powered by
                            Next.js.
                        </p>
                    </div>

                    {/* Documents */}
                    {documents.length > 0 ? (
                        <DocumentList
                            documents={documents}
                            title="Recent Documentation"
                        />
                    ) : (
                        <div className="text-center py-12">
                            <div className="max-w-md mx-auto">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    No Documents Found
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Add some Markdown documents to the{' '}
                                    <code>src/documents</code> folder to get
                                    started.
                                </p>
                                <div className="bg-gray-100 rounded-lg p-4 text-left">
                                    <h4 className="font-semibold text-gray-900 mb-2">
                                        Sample Document Format:
                                    </h4>
                                    <pre className="text-sm text-gray-700">
                                        {`---
title: "Getting Started"
description: "Learn how to use this documentation system"
author: "Aravindh"
date: "2025-01-23"
category: "Guides"
tags: ["getting-started", "tutorial"]
---

# Welcome to the Docs

This is your first document!`}
                                    </pre>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
