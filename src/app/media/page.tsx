'use client';

import { useEffect, useState } from 'react';
import { useMsal } from '@azure/msal-react';
import { loginRequest } from '@/lib/auth-config';
import type { UploadedMedia } from '@/lib/media-service';

interface MediaUploadPageProps {}

export default function MediaUploadPage() {
    const { instance, accounts, inProgress } = useMsal();
    // const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState<UploadedMedia[]>([]);
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load media files on component mount
        loadMediaFiles();
    }, []);

    // useEffect(() => {
    //     setIsAuthenticated(accounts.length > 0);
    //     if (accounts.length > 0) {
    //         loadMediaFiles();
    //     }
    //     setLoading(false);
    // }, [accounts]);

    // const handleLogin = async () => {
    //     try {
    //         await instance.loginPopup(loginRequest);
    //     } catch (error) {
    //         console.error('Login failed:', error);
    //     }
    // };

    // const handleLogout = async () => {
    //     try {
    //         await instance.logoutPopup();
    //     } catch (error) {
    //         console.error('Logout failed:', error);
    //     }
    // };

    const loadMediaFiles = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/media');
            if (response.ok) {
                const files = await response.json();
                setUploadedFiles(files);
            }
        } catch (error) {
            console.error('Error loading media files:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);

        try {
            for (const file of files) {
                const formData = new FormData();
                formData.append('file', file);

                const response = await fetch('/api/media', {
                    method: 'POST',
                    body: formData,
                });

                if (response.ok) {
                    const uploadedFile = await response.json();
                    setUploadedFiles(prev => [uploadedFile, ...prev]);
                } else {
                    const errorData = await response.json();
                    throw new Error(
                        errorData.error || `Failed to upload ${file.name}`
                    );
                }
            }
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Upload failed. Please try again.');
        } finally {
            setUploading(false);
            // Reset file input
            event.target.value = '';
        }
    };

    const handleDeleteFile = async (fileName: string) => {
        if (!confirm('Are you sure you want to delete this file?')) return;

        try {
            const response = await fetch(
                `/api/media/${encodeURIComponent(fileName)}`,
                {
                    method: 'DELETE',
                }
            );

            if (response.ok) {
                setUploadedFiles(prev =>
                    prev.filter(file => file.fileName !== fileName)
                );
            } else {
                throw new Error('Failed to delete file');
            }
        } catch (error) {
            console.error('Delete failed:', error);
            alert('Delete failed. Please try again.');
        }
    };

    const copyToClipboard = (url: string) => {
        navigator.clipboard.writeText(url);
        alert('URL copied to clipboard!');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    /*    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">
                            Media Upload Portal
                        </h1>
                        <p className="text-gray-600 mb-6">
                            Please sign in with your Microsoft account to access
                            the media upload portal.
                        </p>
                        <button
                            onClick={handleLogin}
                            disabled={inProgress !== 'none'}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {inProgress !== 'none'
                                ? 'Signing in...'
                                : 'Sign in with Microsoft'}
                        </button>
                    </div>
                </div>
            </div>
        );
    } */

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            {/* <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Media Upload Portal
                        </h1>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-600">
                                Welcome,{' '}
                                {accounts[0]?.name || accounts[0]?.username}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="text-red-600 hover:text-red-800"
                            >
                                Sign out
                            </button>
                        </div>
                    </div>
                </div>
            </header> */}

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Upload Section */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        Upload Media Files
                    </h2>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <input
                            type="file"
                            multiple
                            accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                            onChange={handleFileUpload}
                            disabled={uploading}
                            className="hidden"
                            id="file-upload"
                        />
                        <label
                            htmlFor="file-upload"
                            className={`cursor-pointer ${uploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                            <div className="text-gray-400 mb-2">
                                <svg
                                    className="mx-auto h-12 w-12"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                    />
                                </svg>
                            </div>
                            <p className="text-gray-600">
                                {uploading
                                    ? 'Uploading...'
                                    : 'Click to upload files or drag and drop'}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                Images, videos, audio, PDF, and document files
                            </p>
                        </label>
                    </div>
                </div>

                {/* Media Gallery */}
                {/* Previously uploaded files will be displayed here with thumbnails, 
                    and scale on hover effect, and a button to copy the URL to clipboard */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        Uploaded Media ({uploadedFiles.length})
                    </h2>

                    {uploadedFiles.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">
                            No media files uploaded yet.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {uploadedFiles.map(file => (
                                <div
                                    key={file.fileName}
                                    className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-200 hover:border-gray-300"
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <h3 className="text-sm font-medium text-gray-900 truncate">
                                            {file.fileName.split('/').pop()}
                                        </h3>
                                        <button
                                            onClick={() =>
                                                handleDeleteFile(file.fileName)
                                            }
                                            className="text-red-500 hover:text-red-700 ml-2"
                                            title="Delete file"
                                        >
                                            <svg
                                                className="h-4 w-4"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                />
                                            </svg>
                                        </button>
                                    </div>

                                    {file.contentType.startsWith('image/') && (
                                        <img
                                            src={file.url}
                                            alt={file.fileName}
                                            className="w-full h-32 object-cover rounded mb-2 hover:scale-105 transition-transform duration-200 cursor-pointer"
                                        />
                                    )}

                                    <div className="text-xs text-gray-500 mb-2">
                                        <p>
                                            Size:{' '}
                                            {(file.size / 1024).toFixed(1)} KB
                                        </p>
                                        <p>
                                            Uploaded:{' '}
                                            {new Date(
                                                file.uploadDate
                                            ).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() =>
                                            copyToClipboard(file.url)
                                        }
                                        className="w-full bg-blue-600 text-white text-xs py-2 px-3 rounded hover:bg-blue-700"
                                    >
                                        Copy URL
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
