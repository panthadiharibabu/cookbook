'use client';

import { useState, useEffect } from 'react';
import { authService } from '@/lib/auth-service';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAuthenticated: () => void;
    environment: 'local' | 'dev' | 'prod';
}

export function AuthModal({
    isOpen,
    onClose,
    onAuthenticated,
    environment,
}: AuthModalProps) {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setPin('');
            setError('');
        }
    }, [isOpen]);

    const handlePinAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!pin) return;

        setLoading(true);
        setError('');

        try {
            const success = await authService.authenticateWithPin(pin);
            if (success) {
                onAuthenticated();
                onClose();
            } else {
                setError('Invalid PIN code');
            }
        } catch (err) {
            setError('Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    const handleAzureAuth = async () => {
        setLoading(true);
        setError('');

        try {
            const success = await authService.authenticateWithAzureAD();
            if (success) {
                onAuthenticated();
                onClose();
            } else {
                setError('Azure AD authentication failed');
            }
        } catch (err) {
            setError('Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        🔒 Authentication Required
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        ✕
                    </button>
                </div>

                {environment === 'prod' ? (
                    // Azure AD Authentication for Production
                    <div className="space-y-4">
                        <p className="text-gray-600">
                            Please authenticate with your Azure AD account to
                            access the document editor.
                        </p>
                        {error && (
                            <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}
                        <button
                            onClick={handleAzureAuth}
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center space-x-2"
                        >
                            {loading ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            ) : (
                                <>
                                    <span>🔑</span>
                                    <span>Sign in with Azure AD</span>
                                </>
                            )}
                        </button>
                    </div>
                ) : (
                    // PIN Authentication for Local/Dev
                    <form onSubmit={handlePinAuth} className="space-y-4">
                        <div>
                            <p className="text-gray-600 mb-3">
                                Enter the development PIN to access the document
                                editor.
                            </p>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                PIN Code
                            </label>
                            <input
                                type="password"
                                value={pin}
                                onChange={e => setPin(e.target.value)}
                                placeholder="Enter PIN"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                disabled={loading}
                                autoFocus
                            />
                        </div>
                        {error && (
                            <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}
                        <button
                            type="submit"
                            disabled={loading || !pin}
                            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center space-x-2"
                        >
                            {loading ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            ) : (
                                <>
                                    <span>🔓</span>
                                    <span>Authenticate</span>
                                </>
                            )}
                        </button>
                    </form>
                )}

                <div className="mt-4 text-xs text-gray-500 text-center">
                    Environment: {environment.toUpperCase()}
                </div>
            </div>
        </div>
    );
}

interface LockStatusProps {
    documentPath?: string;
    onLockAcquired?: () => void;
    onLockReleased?: () => void;
}

interface LockInfo {
    userId: string;
    userName: string;
    expiresAt: string;
    lockedAt: string;
}

export function LockStatus({
    documentPath,
    onLockAcquired,
    onLockReleased,
}: LockStatusProps) {
    const [lockInfo, setLockInfo] = useState<LockInfo | null>(null);
    const [isLocking, setIsLocking] = useState(false);

    useEffect(() => {
        if (documentPath) {
            checkLockStatus();
            // Check lock status every 30 seconds
            const interval = setInterval(checkLockStatus, 30000);
            return () => clearInterval(interval);
        }
    }, [documentPath]);

    const checkLockStatus = async (): Promise<void> => {
        if (!documentPath) return;

        try {
            const status = await authService.isDocumentLocked(documentPath);
            if (status.locked && status.lockInfo) {
                setLockInfo({
                    userId: status.lockInfo.userId,
                    userName: status.lockInfo.userName,
                    expiresAt: status.lockInfo.expiresAt.toISOString(),
                    lockedAt: status.lockInfo.lockedAt.toISOString(),
                });
            } else {
                setLockInfo(null);
            }
        } catch (error) {
            console.error('Failed to check lock status:', error);
            setLockInfo(null);
        }
    };

    const handleLock = async (): Promise<void> => {
        if (!documentPath) return;

        setIsLocking(true);
        try {
            const result = await authService.lockDocument(documentPath);
            if (result.success) {
                await checkLockStatus();
                onLockAcquired?.();
            } else {
                console.error('Lock failed:', result.error);
                alert(result.error || 'Failed to acquire lock');
            }
        } catch (error) {
            console.error('Failed to acquire lock:', error);
            alert('Failed to acquire lock');
        } finally {
            setIsLocking(false);
        }
    };

    const handleRelease = async (): Promise<void> => {
        if (!documentPath) return;

        try {
            const success = await authService.releaseLock(documentPath);
            if (success) {
                setLockInfo(null);
                onLockReleased?.();
            } else {
                console.error('Failed to release lock');
            }
        } catch (error) {
            console.error('Failed to release lock:', error);
        }
    };

    const handleExtend = async (): Promise<void> => {
        if (!documentPath) return;

        try {
            const success = await authService.extendLock(documentPath);
            if (success) {
                await checkLockStatus();
            } else {
                console.error('Failed to extend lock');
            }
        } catch (error) {
            console.error('Failed to extend lock:', error);
        }
    };

    const currentUser = authService.getCurrentUser();
    const isOwnLock =
        lockInfo && currentUser && lockInfo.userId === currentUser.id;
    const isLocked = !!lockInfo;

    if (!documentPath) return null;

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div
                        className={`w-3 h-3 rounded-full ${isLocked ? (isOwnLock ? 'bg-green-500' : 'bg-red-500') : 'bg-gray-300'}`}
                    ></div>
                    <div>
                        <div className="font-medium text-gray-900">
                            {isLocked
                                ? isOwnLock
                                    ? 'Document Locked by You'
                                    : `Locked by ${lockInfo.userName}`
                                : 'Document Available'}
                        </div>
                        {lockInfo && (
                            <div className="text-sm text-gray-500">
                                {isOwnLock ? 'Expires' : 'Locked until'}:{' '}
                                {new Date(lockInfo.expiresAt).toLocaleString()}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex space-x-2">
                    {!isLocked && (
                        <button
                            onClick={handleLock}
                            disabled={isLocking}
                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isLocking ? 'Locking...' : '🔒 Lock'}
                        </button>
                    )}

                    {isOwnLock && (
                        <>
                            <button
                                onClick={handleExtend}
                                className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700"
                            >
                                ⏱️ Extend
                            </button>
                            <button
                                onClick={handleRelease}
                                className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                            >
                                🔓 Release
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
