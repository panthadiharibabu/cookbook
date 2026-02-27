import { NextRequest, NextResponse } from 'next/server';

interface LockSession {
    userId: string;
    userName: string;
    lockedAt: Date;
    expiresAt: Date;
    documentPath: string;
}

// In-memory store for document locks (in production, use Redis or database)
const documentLocks = new Map<string, LockSession>();

export async function POST(request: NextRequest) {
    try {
        const { documentPath, userId, userName } = await request.json();

        if (!documentPath || !userId || !userName) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const currentTime = new Date();
        const existingLock = documentLocks.get(documentPath);

        // Check if document is already locked by another user
        if (
            existingLock &&
            existingLock.expiresAt > currentTime &&
            existingLock.userId !== userId
        ) {
            return NextResponse.json(
                {
                    error: `Document is locked by ${existingLock.userName} until ${existingLock.expiresAt.toLocaleString()}`,
                    locked: true,
                    lockInfo: existingLock,
                },
                { status: 409 }
            );
        }

        // Create or update lock
        const lockSession: LockSession = {
            userId,
            userName,
            lockedAt: currentTime,
            expiresAt: new Date(currentTime.getTime() + 15 * 60 * 1000), // 15 minutes
            documentPath,
        };

        documentLocks.set(documentPath, lockSession);

        // Auto-release lock after expiration
        setTimeout(
            () => {
                const lock = documentLocks.get(documentPath);
                if (lock && lock.userId === userId) {
                    documentLocks.delete(documentPath);
                }
            },
            15 * 60 * 1000
        );

        return NextResponse.json({
            success: true,
            lockInfo: lockSession,
        });
    } catch (error) {
        console.error('Lock acquisition error:', error);
        return NextResponse.json(
            { error: 'Failed to acquire lock' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const documentPath = searchParams.get('documentPath');
        const userId = searchParams.get('userId');

        if (!documentPath || !userId) {
            return NextResponse.json(
                { error: 'Missing required parameters' },
                { status: 400 }
            );
        }

        const lock = documentLocks.get(documentPath);
        if (lock && lock.userId === userId) {
            documentLocks.delete(documentPath);
            return NextResponse.json({ success: true });
        }

        return NextResponse.json(
            { error: 'Lock not found or not owned by user' },
            { status: 404 }
        );
    } catch (error) {
        console.error('Lock release error:', error);
        return NextResponse.json(
            { error: 'Failed to release lock' },
            { status: 500 }
        );
    }
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const documentPath = searchParams.get('documentPath');

    if (!documentPath) {
        return NextResponse.json(
            { error: 'Document path required' },
            { status: 400 }
        );
    }

    const lock = documentLocks.get(documentPath);

    return NextResponse.json({
        isLocked: !!lock,
        lockOwner: lock?.userId || null,
        lockExpires: lock?.expiresAt || null,
        isOwnedByUser: false, // Client will determine this
    });
}

export async function PUT(request: NextRequest) {
    try {
        const { documentPath, userId } = await request.json();

        if (!documentPath || !userId) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const lock = documentLocks.get(documentPath);
        if (lock && lock.userId === userId) {
            lock.expiresAt = new Date(Date.now() + 15 * 60 * 1000);
            return NextResponse.json({
                success: true,
                lockInfo: lock,
            });
        }

        return NextResponse.json(
            { error: 'Lock not found or not owned by user' },
            { status: 404 }
        );
    } catch (error) {
        console.error('Lock extension error:', error);
        return NextResponse.json(
            { error: 'Failed to extend lock' },
            { status: 500 }
        );
    }
}
