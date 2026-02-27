'use client';

import { MsalProvider } from '@azure/msal-react';
import { getMsalInstance } from '@/lib/auth-config';

interface MediaLayoutProps {
    children: React.ReactNode;
}

export default function MediaLayout({ children }: MediaLayoutProps) {
    const msalInstance = getMsalInstance();

    return <MsalProvider instance={msalInstance}>{children}</MsalProvider>;
}
