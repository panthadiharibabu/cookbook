interface AuthConfig {
    environment: 'local' | 'dev' | 'prod';
    pinCode?: string;
    azureAdConfig?: {
        clientId: string;
        authority: string;
        redirectUri: string;
    };
}

interface LockSession {
    userId: string;
    userName: string;
    lockedAt: Date;
    expiresAt: Date;
    documentPath?: string;
}

class AuthService {
    private config: AuthConfig;
    private currentUser: {
        id: string;
        name: string;
        authenticated: boolean;
    } | null = null;
    private documentLocks: Map<string, LockSession> = new Map();
    private sessionKey = 'doc-editor-auth';
    private fileAuthKey = 'doc-editor-file-auth';

    constructor() {
        this.config = this.getAuthConfig();
    }

    private getAuthConfig(): AuthConfig {
        const environment =
            process.env.NODE_ENV === 'production'
                ? 'prod'
                : process.env.NEXT_PUBLIC_ENV === 'dev'
                  ? 'dev'
                  : 'local';

        if (environment === 'prod') {
            return {
                environment: 'prod',
                azureAdConfig: {
                    clientId: process.env.AZURE_B2C_CLIENT_ID || '',
                    authority: process.env.AZURE_B2C_ISSUER_URI || '',
                    redirectUri:
                        typeof window !== 'undefined'
                            ? window.location.origin
                            : '',
                },
            };
        }

        return {
            environment,
            pinCode: '22993322',
        };
    }

    // PIN Authentication for local/dev
    async authenticateWithPin(pin: string): Promise<boolean> {
        if (this.config.environment === 'prod') {
            throw new Error('PIN authentication not available in production');
        }

        if (pin === this.config.pinCode) {
            this.currentUser = {
                id: 'dev-user',
                name: 'Developer',
                authenticated: true,
            };

            // Store in sessionStorage for persistence
            if (typeof window !== 'undefined') {
                sessionStorage.setItem(
                    'auth-session',
                    JSON.stringify({
                        userId: this.currentUser.id,
                        userName: this.currentUser.name,
                        authenticatedAt: new Date().toISOString(),
                        method: 'pin',
                    })
                );
            }

            return true;
        }

        return false;
    }

    // Azure AD Authentication for production
    async authenticateWithAzureAD(): Promise<boolean> {
        if (this.config.environment !== 'prod') {
            throw new Error(
                'Azure AD authentication only available in production'
            );
        }

        // In a real implementation, this would integrate with Microsoft Authentication Library (MSAL)
        // For now, we'll simulate the Azure AD flow
        try {
            // This would be replaced with actual MSAL implementation
            const azureAdResponse = await this.simulateAzureADAuth();

            if (azureAdResponse.success && azureAdResponse.user) {
                this.currentUser = {
                    id: azureAdResponse.user.id,
                    name: azureAdResponse.user.name,
                    authenticated: true,
                };

                if (typeof window !== 'undefined') {
                    sessionStorage.setItem(
                        'auth-session',
                        JSON.stringify({
                            userId: this.currentUser.id,
                            userName: this.currentUser.name,
                            authenticatedAt: new Date().toISOString(),
                            method: 'azuread',
                        })
                    );
                }

                return true;
            }
        } catch (error) {
            console.error('Azure AD authentication failed:', error);
        }

        return false;
    }

    private async simulateAzureADAuth(): Promise<{
        success: boolean;
        user?: { id: string; name: string };
    }> {
        // This is a simulation - replace with actual MSAL implementation
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    success: true,
                    user: {
                        id: 'azure-user-123',
                        name: 'Azure User',
                    },
                });
            }, 1000);
        });
    }

    // Check if user is authenticated
    isAuthenticated(): boolean {
        if (this.currentUser?.authenticated) {
            return true;
        }

        // Check sessionStorage for existing session
        if (typeof window !== 'undefined') {
            const session = sessionStorage.getItem('auth-session');
            if (session) {
                const sessionData = JSON.parse(session);
                this.currentUser = {
                    id: sessionData.userId,
                    name: sessionData.userName,
                    authenticated: true,
                };
                return true;
            }
        }

        return false;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Logout
    logout(): void {
        this.currentUser = null;
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem('auth-session');
        }

        // Release all locks held by this user
        this.releaseAllUserLocks();
    }

    // Document Locking System
    async lockDocument(
        documentPath: string
    ): Promise<{ success: boolean; error?: string }> {
        if (!this.isAuthenticated()) {
            return { success: false, error: 'User not authenticated' };
        }

        try {
            const response = await fetch('/api/locks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    documentPath,
                    userId: this.currentUser!.id,
                    userName: this.currentUser!.name,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                return { success: true };
            } else {
                return { success: false, error: data.error };
            }
        } catch (error) {
            return { success: false, error: 'Failed to acquire lock' };
        }
    }

    // Release document lock
    async releaseLock(documentPath: string): Promise<boolean> {
        if (!this.currentUser) return false;

        try {
            const response = await fetch(
                `/api/locks?documentPath=${encodeURIComponent(documentPath)}&userId=${encodeURIComponent(this.currentUser.id)}`,
                {
                    method: 'DELETE',
                }
            );

            return response.ok;
        } catch (error) {
            console.error('Failed to release lock:', error);
            return false;
        }
    }

    // Release all locks for current user (client-side cleanup only)
    releaseAllUserLocks(): void {
        // This method is kept for client-side state management
        // Server-side locks will expire automatically
    }

    // Check if document is locked
    async isDocumentLocked(
        documentPath: string
    ): Promise<{ locked: boolean; lockInfo?: LockSession }> {
        try {
            const response = await fetch(
                `/api/locks?documentPath=${encodeURIComponent(documentPath)}`
            );

            if (response.ok) {
                const data = await response.json();
                return data;
            }
        } catch (error) {
            console.error('Failed to check lock status:', error);
        }

        return { locked: false };
    }

    // Extend lock duration
    async extendLock(documentPath: string): Promise<boolean> {
        if (!this.currentUser) return false;

        try {
            const response = await fetch('/api/locks', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    documentPath,
                    userId: this.currentUser.id,
                }),
            });

            return response.ok;
        } catch (error) {
            console.error('Failed to extend lock:', error);
            return false;
        }
    }

    // Get all active locks (not implemented for client-side)
    getActiveLocks(): LockSession[] {
        // This would require a separate API endpoint to list all locks
        // For now, return empty array
        return [];
    }

    // Check if user is authenticated for a specific file
    isAuthenticatedForFile(filePath: string): boolean {
        const fileAuth = sessionStorage.getItem(this.fileAuthKey);
        if (!fileAuth) return false;

        const authData = JSON.parse(fileAuth);
        return authData[filePath] && authData[filePath].authenticated;
    }

    // Authenticate user for a specific file
    authenticateForFile(filePath: string, pin: string): boolean {
        if (pin !== '22993322') return false;

        const fileAuth = JSON.parse(
            sessionStorage.getItem(this.fileAuthKey) || '{}'
        );
        fileAuth[filePath] = {
            authenticated: true,
            timestamp: Date.now(),
            user: 'editor-user',
        };

        sessionStorage.setItem(this.fileAuthKey, JSON.stringify(fileAuth));
        return true;
    }

    // Remove authentication for a specific file
    unauthenticateFile(filePath: string): void {
        const fileAuth = JSON.parse(
            sessionStorage.getItem(this.fileAuthKey) || '{}'
        );
        delete fileAuth[filePath];
        sessionStorage.setItem(this.fileAuthKey, JSON.stringify(fileAuth));
    }

    // Get current user for a file
    getCurrentUserForFile(filePath: string): { name: string } | null {
        if (!this.isAuthenticatedForFile(filePath)) return null;
        return { name: 'Editor User' };
    }
}

// Export singleton instance
export const authService = new AuthService();
export type { LockSession, AuthConfig };
