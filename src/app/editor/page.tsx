'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DocumentViewer } from '@/components/DocumentViewer';
import { getMarkdocService, type ParsedDocument } from '@/lib/markdoc';
import { Preloader } from '@/components/Preloader';
import { FileLockModal } from '@/components/FileLockModal';
import { authService } from '@/lib/auth-service';

interface DocumentMetadata {
    title?: string;
    description?: string;
    author?: string;
    date?: string;
    category?: string;
    tags?: string[];
}

export default function DocumentEditorPage() {
    const router = useRouter();
    const [isProduction, setIsProduction] = useState(false);
    const [environment, setEnvironment] = useState<'local' | 'dev' | 'prod'>(
        'local'
    );
    const [fileName, setFileName] = useState('');
    const [content, setContent] = useState('');
    const [frontmatter, setFrontmatter] = useState<DocumentMetadata>({
        title: '',
        description: '',
        author: '',
        date: '',
        category: '',
        tags: [],
    });
    const [preview, setPreview] = useState<ParsedDocument | null>(null);
    const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{
        type: 'success' | 'error';
        text: string;
    } | null>(null);
    const [editingExisting, setEditingExisting] = useState(false);
    const [tagInput, setTagInput] = useState('');
    const [existingFiles, setExistingFiles] = useState<string[]>([]);
    const [showFileBrowser, setShowFileBrowser] = useState(false);
    const [showFileLockModal, setShowFileLockModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [lockStatus, setLockStatus] = useState<{
        isLocked: boolean;
        lockOwner?: string;
        isOwnedByCurrentUser: boolean;
    }>({
        isLocked: false,
        isOwnedByCurrentUser: false,
    });

    // Check environment and load files
    useEffect(() => {
        const checkEnvironment = async () => {
            try {
                const response = await fetch('/api/documents');
                if (response.status === 403) {
                    setIsProduction(true);
                    setEnvironment('prod');
                } else {
                    setEnvironment(
                        process.env.NEXT_PUBLIC_ENV === 'dev' ? 'dev' : 'local'
                    );
                    await loadExistingFiles();
                }
            } catch (error) {
                console.error('Environment check failed:', error);
                setIsProduction(true);
                setEnvironment('prod');
            }
        };

        checkEnvironment();
    }, []);

    // Set default date after mount to avoid hydration issues
    useEffect(() => {
        if (!frontmatter.date) {
            setFrontmatter(prev => ({
                ...prev,
                date: new Date().toISOString().split('T')[0],
            }));
        }
    }, []);

    const loadExistingFiles = async (): Promise<void> => {
        try {
            const response = await fetch('/api/documents/list');
            if (response.ok) {
                const data = await response.json();
                setExistingFiles(data.files || []);
            }
        } catch (error) {
            console.error('Failed to load existing files:', error);
        }
    };

    const loadDocument = async (file: string): Promise<void> => {
        try {
            setIsLoading(true);
            const response = await fetch(
                `/api/documents?fileName=${encodeURIComponent(file)}`
            );
            if (response.ok) {
                const data = await response.json();
                setFileName(file);
                setContent(data.content || '');
                setFrontmatter(data.frontmatter || {});
                setEditingExisting(true);
                setTagInput(data.frontmatter?.tags?.join(', ') || '');

                // For existing documents, set them as locked by default
                setLockStatus({
                    isLocked: true,
                    lockOwner: 'system',
                    isOwnedByCurrentUser: false,
                });
            } else {
                showMessage('error', 'Failed to load document');
            }
        } catch (error) {
            console.error('Load document failed:', error);
            showMessage('error', 'Failed to load document');
        } finally {
            setIsLoading(false);
        }
    };

    // Load document if editing
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const editFile = urlParams.get('edit');
        if (editFile) {
            loadDocument(editFile);
        }
    }, []);

    // Check lock status when file changes
    useEffect(() => {
        if (fileName) {
            checkLockStatus();
        }
    }, [fileName]);

    const checkLockStatus = async (): Promise<void> => {
        if (!fileName) return;

        try {
            const response = await fetch(
                `/api/locks?documentPath=${encodeURIComponent(fileName)}`
            );
            if (response.ok) {
                const data = await response.json();

                const currentUser = authService.getCurrentUserForFile?.('');

                setLockStatus({
                    isLocked: data.isLocked || false,
                    lockOwner: data.lockOwner,
                    isOwnedByCurrentUser:
                        data.isLocked &&
                        currentUser &&
                        data.lockOwner === 'editor-user',
                });
            }
        } catch (error) {
            console.error('Failed to check lock status:', error);
        }
    };

    const handleEditClick = (): void => {
        if (!fileName) return;

        // Only require authentication for existing documents that are locked
        if (
            editingExisting &&
            lockStatus.isLocked &&
            !lockStatus.isOwnedByCurrentUser
        ) {
            setShowFileLockModal(true);
        } else if (editingExisting && !lockStatus.isOwnedByCurrentUser) {
            // For existing documents, acquire lock automatically
            acquireLockForExisting();
        }
    };

    const acquireLockForExisting = async (): Promise<void> => {
        if (!fileName) return;

        try {
            setIsLoading(true);
            // For existing documents, show auth modal first
            setShowFileLockModal(true);
        } catch (error) {
            console.error('Failed to acquire lock:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLockAcquired = (): void => {
        setLockStatus(prev => ({
            ...prev,
            isLocked: true,
            isOwnedByCurrentUser: true,
            lockOwner: 'editor-user',
        }));
    };

    const generatePreview = (): void => {
        try {
            let fullContent = '';
            if (
                frontmatter &&
                Object.keys(frontmatter).some(
                    key => frontmatter[key as keyof DocumentMetadata]
                )
            ) {
                fullContent += '---\n';
                Object.entries(frontmatter).forEach(([key, value]) => {
                    if (value) {
                        if (Array.isArray(value)) {
                            fullContent += `${key}: [${value.map(v => `"${v}"`).join(', ')}]\n`;
                        } else {
                            fullContent += `${key}: "${value}"\n`;
                        }
                    }
                });
                fullContent += '---\n\n';
            }
            fullContent += content;

            const markdocService = getMarkdocService();
            const parsed = markdocService.parseDocument(fullContent);
            setPreview(parsed);
        } catch (error) {
            console.error('Preview generation failed:', error);
            setPreview(null);
        }
    };

    useEffect(() => {
        if (activeTab === 'preview') {
            generatePreview();
        }
    }, [activeTab, content, frontmatter]);

    const showMessage = (type: 'success' | 'error', text: string): void => {
        setMessage({ type, text });
        setTimeout(() => setMessage(null), 5000);
    };

    const handleSave = async (): Promise<void> => {
        // For new documents, no lock required
        if (!editingExisting) {
            // Allow saving new documents without lock
        } else if (!lockStatus.isOwnedByCurrentUser) {
            showMessage(
                'error',
                'You must authenticate to edit existing documents'
            );
            return;
        }

        if (!fileName.trim()) {
            showMessage('error', 'Please enter a file name');
            return;
        }

        if (!content.trim()) {
            showMessage('error', 'Please enter some content');
            return;
        }

        setSaving(true);
        try {
            const parsedTags = tagInput
                .split(',')
                .map(tag => tag.trim())
                .filter(tag => tag.length > 0);

            const metadata = {
                ...frontmatter,
                tags: parsedTags.length > 0 ? parsedTags : undefined,
            };

            const response = await fetch('/api/documents', {
                method: editingExisting ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fileName: fileName.endsWith('.md')
                        ? fileName
                        : `${fileName}.md`,
                    content,
                    frontmatter: metadata,
                }),
            });

            if (response.ok) {
                const result = await response.json();
                showMessage(
                    'success',
                    `Document ${editingExisting ? 'updated' : 'created'} successfully!`
                );
                if (!editingExisting) {
                    setEditingExisting(true);
                    const newUrl = new URL(window.location.href);
                    newUrl.searchParams.set('edit', result.fileName);
                    window.history.replaceState({}, '', newUrl.toString());
                    await loadExistingFiles();
                }
            } else {
                const error = await response.json();
                showMessage('error', error.error || 'Failed to save document');
            }
        } catch (error) {
            console.error('Save failed:', error);
            showMessage('error', 'Failed to save document');
        } finally {
            setSaving(false);
        }
    };

    const insertMarkdocComponent = (componentType: string): void => {
        let template = '';
        switch (componentType) {
            case 'callout-info':
                template =
                    '\n{% callout type="info" %}\nYour information here\n{% /callout %}\n';
                break;
            case 'callout-warning':
                template =
                    '\n{% callout type="warning" %}\nYour warning here\n{% /callout %}\n';
                break;
            case 'callout-error':
                template =
                    '\n{% callout type="error" %}\nYour error message here\n{% /callout %}\n';
                break;
            case 'callout-success':
                template =
                    '\n{% callout type="success" %}\nYour success message here\n{% /callout %}\n';
                break;
            case 'figure':
                template =
                    '\n{% figure src="/path/to/image.jpg" alt="Description" caption="Image caption" /%}\n';
                break;
            case 'code-block':
                template =
                    '\n```javascript\n// Your code here\nconsole.log("Hello, world!");\n```\n';
                break;
        }
        setContent(prev => prev + template);
    };

    const handleNewDocument = (): void => {
        setFileName('');
        setContent('');
        setFrontmatter({
            title: '',
            description: '',
            author: '',
            date: new Date().toISOString().split('T')[0],
            category: '',
            tags: [],
        });
        setTagInput('');
        setEditingExisting(false);
        // New documents are unlocked and editable by default
        setLockStatus({
            isLocked: false,
            isOwnedByCurrentUser: true,
        });
        window.history.replaceState({}, '', '/editor');
    };

    if (isProduction) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">
                        Access Restricted
                    </h1>
                    <p className="text-gray-600 mb-6">
                        Document creation is only available in development
                        environments.
                    </p>
                    <button
                        onClick={() => router.push('/')}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Preloader isLoading={isLoading} message="Loading document..." />

            <FileLockModal
                isOpen={showFileLockModal}
                filePath={fileName}
                lockOwner={lockStatus.lockOwner}
                onClose={() => setShowFileLockModal(false)}
                onAuthenticated={() => {}}
                onLockAcquired={handleLockAcquired}
            />

            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => router.push('/')}
                                className="text-blue-600 hover:text-blue-800"
                            >
                                ← Back to Docs
                            </button>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {editingExisting
                                    ? 'Edit Document'
                                    : 'Create New Document'}
                            </h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span
                                className={`text-sm font-medium ${environment === 'prod' ? 'text-red-600' : 'text-green-600'}`}
                            >
                                📝 {environment.toUpperCase()} Mode
                            </span>

                            <button
                                onClick={() =>
                                    setShowFileBrowser(!showFileBrowser)
                                }
                                className="text-gray-600 hover:text-gray-800 px-3 py-1 rounded border border-gray-300 text-sm"
                            >
                                📁 Browse Files
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={
                                    saving ||
                                    (editingExisting &&
                                        !lockStatus.isOwnedByCurrentUser)
                                }
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                title={
                                    editingExisting &&
                                    !lockStatus.isOwnedByCurrentUser
                                        ? 'Authenticate to edit existing document'
                                        : ''
                                }
                            >
                                {saving ? 'Saving...' : 'Save Document'}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Message */}
            {message && (
                <div
                    className={`p-4 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {message.text}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex gap-8">
                    {/* File Browser Sidebar */}
                    {showFileBrowser && (
                        <div className="w-64 bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-fit">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                Existing Documents
                            </h3>
                            <div className="space-y-1 max-h-96 overflow-y-auto">
                                {existingFiles.length === 0 ? (
                                    <p className="text-gray-500 text-sm">
                                        No documents found
                                    </p>
                                ) : (
                                    existingFiles.map(file => (
                                        <button
                                            key={file}
                                            onClick={() => loadDocument(file)}
                                            className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded border-l-2 border-transparent hover:border-blue-500 transition-colors"
                                        >
                                            <div className="font-medium text-gray-900 truncate">
                                                {file
                                                    .split('/')
                                                    .pop()
                                                    ?.replace('.md', '')}
                                            </div>
                                            <div className="text-gray-500 text-xs truncate">
                                                {file}
                                            </div>
                                        </button>
                                    ))
                                )}
                            </div>
                            <button
                                onClick={handleNewDocument}
                                className="w-full mt-4 bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700"
                            >
                                + New Document
                            </button>
                        </div>
                    )}

                    <div
                        className={`flex-1 ${showFileBrowser ? '' : 'max-w-none'}`}
                    >
                        {/* Lock Status Indicator - only show for existing documents */}
                        {fileName && editingExisting && (
                            <div
                                className={`mb-4 p-3 rounded-lg border ${
                                    lockStatus.isOwnedByCurrentUser
                                        ? 'bg-green-50 border-green-200'
                                        : lockStatus.isLocked
                                          ? 'bg-red-50 border-red-200'
                                          : 'bg-yellow-50 border-yellow-200'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span
                                        className={`text-sm font-medium ${
                                            lockStatus.isOwnedByCurrentUser
                                                ? 'text-green-700'
                                                : lockStatus.isLocked
                                                  ? 'text-red-700'
                                                  : 'text-yellow-700'
                                        }`}
                                    >
                                        {lockStatus.isOwnedByCurrentUser
                                            ? '🔓 You have editing access'
                                            : lockStatus.isLocked
                                              ? `🔒 Document locked - authentication required`
                                              : '🔒 File not locked'}
                                    </span>
                                    {!lockStatus.isOwnedByCurrentUser && (
                                        <button
                                            onClick={handleEditClick}
                                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                                        >
                                            🔑 Authenticate to Edit
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Show editor content based on document type and lock status */}
                        {!editingExisting || lockStatus.isOwnedByCurrentUser ? (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* Editor Section */}
                                <div className="lg:col-span-2">
                                    {/* Metadata Form */}
                                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                                            Document Metadata
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    File Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={fileName}
                                                    onChange={e =>
                                                        setFileName(
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="my-document.md"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                    disabled={editingExisting}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Title
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        frontmatter.title || ''
                                                    }
                                                    onChange={e =>
                                                        setFrontmatter(
                                                            prev => ({
                                                                ...prev,
                                                                title: e.target
                                                                    .value,
                                                            })
                                                        )
                                                    }
                                                    placeholder="Document Title"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Author
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        frontmatter.author || ''
                                                    }
                                                    onChange={e =>
                                                        setFrontmatter(
                                                            prev => ({
                                                                ...prev,
                                                                author: e.target
                                                                    .value,
                                                            })
                                                        )
                                                    }
                                                    placeholder="Author Name"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Category
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        frontmatter.category ||
                                                        ''
                                                    }
                                                    onChange={e =>
                                                        setFrontmatter(
                                                            prev => ({
                                                                ...prev,
                                                                category:
                                                                    e.target
                                                                        .value,
                                                            })
                                                        )
                                                    }
                                                    placeholder="Documentation Category"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Description
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        frontmatter.description ||
                                                        ''
                                                    }
                                                    onChange={e =>
                                                        setFrontmatter(
                                                            prev => ({
                                                                ...prev,
                                                                description:
                                                                    e.target
                                                                        .value,
                                                            })
                                                        )
                                                    }
                                                    placeholder="Brief description of the document"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Tags (comma-separated)
                                                </label>
                                                <input
                                                    type="text"
                                                    value={tagInput}
                                                    onChange={e =>
                                                        setTagInput(
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="tutorial, guide, api, etc."
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Editor Tabs */}
                                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                                        <div className="border-b border-gray-200">
                                            <nav className="flex">
                                                <button
                                                    onClick={() =>
                                                        setActiveTab('edit')
                                                    }
                                                    className={`px-6 py-3 text-sm font-medium ${
                                                        activeTab === 'edit'
                                                            ? 'text-blue-600 border-b-2 border-blue-600'
                                                            : 'text-gray-500 hover:text-gray-700'
                                                    }`}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        setActiveTab('preview')
                                                    }
                                                    className={`px-6 py-3 text-sm font-medium ${
                                                        activeTab === 'preview'
                                                            ? 'text-blue-600 border-b-2 border-blue-600'
                                                            : 'text-gray-500 hover:text-gray-700'
                                                    }`}
                                                >
                                                    Preview
                                                </button>
                                            </nav>
                                        </div>

                                        <div className="p-6">
                                            {activeTab === 'edit' ? (
                                                <textarea
                                                    value={content}
                                                    onChange={e =>
                                                        setContent(
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Write your Markdoc content here..."
                                                    className="w-full h-96 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm text-gray-900"
                                                />
                                            ) : (
                                                <div className="min-h-96 prose prose-lg max-w-none">
                                                    {preview ? (
                                                        <DocumentViewer
                                                            document={preview}
                                                            showMetadata={false}
                                                        />
                                                    ) : (
                                                        <p className="text-gray-500 italic">
                                                            Preview will appear
                                                            here...
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Sidebar */}
                                <div className="space-y-6">
                                    {/* Quick Insert */}
                                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            Quick Insert
                                        </h3>
                                        <div className="space-y-2">
                                            <button
                                                onClick={() =>
                                                    insertMarkdocComponent(
                                                        'callout-info'
                                                    )
                                                }
                                                className="w-full text-left px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded hover:bg-blue-100"
                                            >
                                                📘 Info Callout
                                            </button>
                                            <button
                                                onClick={() =>
                                                    insertMarkdocComponent(
                                                        'callout-warning'
                                                    )
                                                }
                                                className="w-full text-left px-3 py-2 text-sm bg-yellow-50 text-yellow-700 rounded hover:bg-yellow-100"
                                            >
                                                ⚠️ Warning Callout
                                            </button>
                                            <button
                                                onClick={() =>
                                                    insertMarkdocComponent(
                                                        'callout-error'
                                                    )
                                                }
                                                className="w-full text-left px-3 py-2 text-sm bg-red-50 text-red-700 rounded hover:bg-red-100"
                                            >
                                                ❌ Error Callout
                                            </button>
                                            <button
                                                onClick={() =>
                                                    insertMarkdocComponent(
                                                        'callout-success'
                                                    )
                                                }
                                                className="w-full text-left px-3 py-2 text-sm bg-green-50 text-green-700 rounded hover:bg-green-100"
                                            >
                                                ✅ Success Callout
                                            </button>
                                            <button
                                                onClick={() =>
                                                    insertMarkdocComponent(
                                                        'figure'
                                                    )
                                                }
                                                className="w-full text-left px-3 py-2 text-sm bg-gray-50 text-gray-700 rounded hover:bg-gray-100"
                                            >
                                                🖼️ Figure/Image
                                            </button>
                                            <button
                                                onClick={() =>
                                                    insertMarkdocComponent(
                                                        'code-block'
                                                    )
                                                }
                                                className="w-full text-left px-3 py-2 text-sm bg-gray-50 text-gray-700 rounded hover:bg-gray-100"
                                            >
                                                💻 Code Block
                                            </button>
                                        </div>
                                    </div>

                                    {/* Help */}
                                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            Markdoc Syntax
                                        </h3>
                                        <div className="text-sm text-gray-600 space-y-2">
                                            <div>
                                                <strong># Heading 1</strong>
                                                <div className="text-gray-500">
                                                    ## Heading 2
                                                </div>
                                            </div>
                                            <div>
                                                <strong>**Bold text**</strong>
                                                <div className="text-gray-500">
                                                    *Italic text*
                                                </div>
                                            </div>
                                            <div>
                                                <strong>[Link](url)</strong>
                                                <div className="text-gray-500">
                                                    ![Image](url)
                                                </div>
                                            </div>
                                            <div>
                                                <strong>- List item</strong>
                                                <div className="text-gray-500">
                                                    1. Numbered item
                                                </div>
                                            </div>
                                            <div>
                                                <strong>`inline code`</strong>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tips */}
                                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            Tips
                                        </h3>
                                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                                            <li>
                                                Use the preview tab to see how
                                                your document will look.
                                            </li>
                                            <li>
                                                Frontmatter is optional but
                                                helps with organization.
                                            </li>
                                            <li>
                                                Tags can be used for better
                                                searchability.
                                            </li>
                                            <li>
                                                Save frequently to avoid losing
                                                changes.
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
                                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                                    Document Locked
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    This document requires authentication to
                                    edit. Click "Authenticate to Edit" above to
                                    proceed.
                                </p>
                                <button
                                    onClick={handleEditClick}
                                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                                >
                                    🔑 Authenticate to Edit
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
