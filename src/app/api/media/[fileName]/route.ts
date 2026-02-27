import { NextRequest, NextResponse } from 'next/server';
import { getMediaService } from '@/lib/media-service';

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ fileName: string }> }
) {
    try {
        const { fileName } = await params;
        const decodedFileName = decodeURIComponent(fileName);
        const mediaService = getMediaService();

        const success = await mediaService.deleteMedia(decodedFileName);

        if (success) {
            return NextResponse.json({ success: true });
        } else {
            return NextResponse.json(
                { error: 'Failed to delete file' },
                { status: 500 }
            );
        }
    } catch (error) {
        console.error('Delete error:', error);
        return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
    }
}

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ fileName: string }> }
) {
    try {
        const { fileName } = await params;
        const decodedFileName = decodeURIComponent(fileName);
        const mediaService = getMediaService();

        const url = await mediaService.getMediaUrl(decodedFileName);
        return NextResponse.json({ url });
    } catch (error) {
        console.error('Error getting media URL:', error);
        return NextResponse.json(
            { error: 'Failed to get media URL' },
            { status: 500 }
        );
    }
}
