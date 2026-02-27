'use client';

import { useState } from 'react';
import { authService } from '@/lib/auth-service';

interface FileLockModalProps {
    isOpen: boolean;
    filePath: string;
    lockOwner?: string;
    onClose: () => void;
    onAuthenticated: () => void;
    onLockAcquired: () => void;
}

export const FileLockModal: React.FC<FileLockModalProps> = ({
    isOpen,
    filePath,
    lockOwner,
    onClose,
    onAuthenticated,
    onLockAcquired,
}) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const [isLocking, setIsLocking] = useState(false);

    if (!isOpen) return null;

    const handleAuthenticate = async () => {
        if (!authService.authenticateForFile(filePath, pin)) {
            setError('Invalid PIN');
            return;
        }

        setError('');
        onAuthenticated();

        // Now try to acquire lock
        setIsLocking(true);
        try {
            const response = await fetch('/api/locks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    documentPath: filePath,
                    userId: 'editor-user',
                    userName: 'Editor User',
                }),
            });

            if (response.ok) {
                onLockAcquired();
                onClose();
            } else {
                const data = await response.json();
                setError(data.error || 'Failed to acquire lock');
            }
        } catch (error) {
            setError('Failed to acquire lock');
        } finally {
            setIsLocking(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                    {lockOwner ? 'File Locked' : 'Authentication Required'}
                </h2>

                {lockOwner ? (
                    <div className="mb-4">
                        <p className="text-gray-600 mb-2">
                            This file is currently locked by:{' '}
                            <strong>{lockOwner}</strong>
                        </p>
                        <p className="text-sm text-gray-500">
                            Enter PIN to take over the lock and start editing.
                        </p>
                    </div>
                ) : (
                    <p className="text-gray-600 mb-4">
                        Enter PIN to lock this file for editing.
                    </p>
                )}

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        PIN Code
                    </label>
                    <input
                        type="password"
                        value={pin}
                        onChange={e => setPin(e.target.value)}
                        placeholder="Enter PIN"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        onKeyPress={e =>
                            e.key === 'Enter' && handleAuthenticate()
                        }
                    />
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-700 text-sm">{error}</p>
                    </div>
                )}

                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800"
                        disabled={isLocking}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleAuthenticate}
                        disabled={!pin.trim() || isLocking}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        {isLocking ? 'Acquiring Lock...' : 'Authenticate '}
                    </button>
                </div>
            </div>
        </div>
    );
};
