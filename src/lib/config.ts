export function isMediaUploadEnabled(): boolean {
    return !!(
        process.env.AZURE_STORAGE_CONNECTION_STRING &&
        process.env.NEXT_PUBLIC_AZURE_CLIENT_ID &&
        process.env.NEXT_PUBLIC_AZURE_TENANT_ID
    );
}
