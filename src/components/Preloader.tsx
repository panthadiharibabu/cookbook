'use client';

import { useEffect, useState } from 'react';

interface PreloaderProps {
    isLoading: boolean;
    message?: string;
}

export const Preloader: React.FC<PreloaderProps> = ({
    isLoading,
    message = 'Loading...',
}) => {
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
            <div className="text-center">
                {/* Using a CSS animation as fallback since no specific GIF was provided */}
                <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="text-gray-600 font-medium">{message}</p>
            </div>
        </div>
    );
};

// Alternative version if you have a GIF file
export const GifPreloader: React.FC<PreloaderProps> = ({
    isLoading,
    message = 'Loading...',
}) => {
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
            <div className="text-center">
                {/* Replace with your actual GIF path */}
                <img
                    src="/loading.gif"
                    alt="Loading..."
                    className="w-16 h-16 mx-auto mb-4"
                    onError={e => {
                        // Fallback to CSS animation if GIF fails to load
                        e.currentTarget.style.display = 'none';
                        const nextElement = e.currentTarget
                            .nextElementSibling as HTMLElement;
                        if (nextElement) {
                            nextElement.style.display = 'block';
                        }
                    }}
                />
                {/* Fallback spinner */}
                <div className="relative w-16 h-16 mx-auto mb-4 hidden">
                    <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="text-gray-600 font-medium">{message}</p>
            </div>
        </div>
    );
};
