// LoginService Production Configuration
// This file contains the configuration for authentication services

interface LoginServiceProdConfig {
    // Azure B2C Configuration
    azureB2C: {
        clientId: string;
        clientSecret: string;
        issuerUri: string;
        signinPolicy: string;
        corsAllowedOrigins: string[];
    };

    // JWT Configuration
    jwt: {
        audience: string;
        jwkSetUri: string;
        secret: string;
    };

    // Database Configuration
    database: {
        driver: string;
        url: string;
        username: string;
        password: string;
    };

    // Service Configuration
    service: {
        name: string;
        tenantId: string;
    };

    // Development Settings
    development: {
        pinCode: string;
        bypassAuth: boolean;
    };
}

export const LoginService_ProdConfig: LoginServiceProdConfig = {
    azureB2C: {
        clientId: process.env.AZURE_B2C_CLIENT_ID || '',
        clientSecret: process.env.AZURE_B2C_CLIENT_SECRET || '',
        issuerUri: process.env.AZURE_B2C_ISSUER_URI || '',
        signinPolicy:
            process.env.AZURE_B2C_SIGNIN_POLICY || 'b2c_1a_signup_signin',
        corsAllowedOrigins: (process.env.CORS_ALLOWED_ORIGINS || '')
            .split(',')
            .filter(Boolean),
    },

    jwt: {
        audience: process.env.JWT_AUDIENCE || '',
        jwkSetUri: process.env.JWT_JWK_SET_URI || '',
        secret: process.env.JWT_SECRET || '',
    },

    database: {
        driver:
            process.env.DB_DRIVER ||
            'com.microsoft.sqlserver.jdbc.SQLServerDriver',
        url: process.env.MSSQL_URL || '',
        username: process.env.MSSQL_USERNAME || '',
        password: process.env.MSSQL_PASSWORD || '',
    },

    service: {
        name: process.env.serviceName || 'login-service-app-service',
        tenantId: process.env.TENANT_ID || '',
    },

    development: {
        pinCode: '22993322', // PIN for local/dev environments
        bypassAuth: process.env.NODE_ENV !== 'production',
    },
};

// Environment-specific configuration getter
export function getLoginConfig(
    environment: 'local' | 'dev' | 'prod' = 'local'
) {
    const baseConfig = LoginService_ProdConfig;

    switch (environment) {
        case 'prod':
            return {
                ...baseConfig,
                development: {
                    ...baseConfig.development,
                    bypassAuth: false,
                },
            };

        case 'dev':
            return {
                ...baseConfig,
                development: {
                    ...baseConfig.development,
                    bypassAuth: true,
                },
            };

        case 'local':
        default:
            return {
                ...baseConfig,
                development: {
                    ...baseConfig.development,
                    bypassAuth: true,
                },
            };
    }
}

// Authentication method selector
export function getAuthMethod(
    environment: 'local' | 'dev' | 'prod'
): 'pin' | 'azuread' {
    return environment === 'prod' ? 'azuread' : 'pin';
}

// Validation helpers
export function validateConfig(config: LoginServiceProdConfig): boolean {
    const requiredEnvVars = [
        'AZURE_B2C_CLIENT_ID',
        'AZURE_B2C_CLIENT_SECRET',
        'AZURE_B2C_ISSUER_URI',
        'JWT_AUDIENCE',
        'JWT_SECRET',
    ];

    const missingVars = requiredEnvVars.filter(
        varName => !process.env[varName]
    );

    if (missingVars.length > 0) {
        console.warn('Missing environment variables:', missingVars);
        return false;
    }

    return true;
}

export default LoginService_ProdConfig;
