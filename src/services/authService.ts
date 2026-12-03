export interface SignInCredentials {
  email: string;
  password: string;
}

export interface AuthSession {
  userId: string;
  email: string;
  displayName?: string;
  token?: string;
}

export type AuthErrorCode =
  | 'INVALID_CREDENTIALS'
  | 'NETWORK_ERROR'
  | 'NOT_CONFIGURED'
  | 'UNKNOWN_ERROR';

export interface AuthResult {
  success: boolean;
  session?: AuthSession;
  errorCode?: AuthErrorCode;
  errorMessage?: string;
  redirectUrl?: string;
}

export interface AuthService {
  readonly isConfigured: boolean;
  readonly modeLabel: string;
  signIn(credentials: SignInCredentials): Promise<AuthResult>;
}

/**
 * Production HTTP authentication service.
 * Active only when VITE_AUTH_API_URL is explicitly configured in the environment.
 */
class ApiAuthService implements AuthService {
  readonly isConfigured = true;
  readonly modeLabel = 'production';
  private readonly endpointUrl: string;

  constructor(endpointUrl: string) {
    this.endpointUrl = endpointUrl;
  }

  async signIn(credentials: SignInCredentials): Promise<AuthResult> {
    try {
      const response = await fetch(this.endpointUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          email: credentials.email.trim(),
          password: credentials.password,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { message?: string; userId?: string; email?: string; displayName?: string; token?: string; redirectUrl?: string }
        | null;

      if (!response.ok) {
        return {
          success: false,
          errorCode: response.status === 401 || response.status === 403 ? 'INVALID_CREDENTIALS' : 'UNKNOWN_ERROR',
          errorMessage:
            payload?.message ||
            'Unable to verify your credentials. Please check your email and password and try again.',
        };
      }

      if (!payload?.userId || !payload?.email) {
        return {
          success: false,
          errorCode: 'UNKNOWN_ERROR',
          errorMessage: 'Authentication response was incomplete. Please contact a system administrator.',
        };
      }

      return {
        success: true,
        session: {
          userId: payload.userId,
          email: payload.email,
          displayName: payload.displayName,
          token: payload.token,
        },
        redirectUrl: payload.redirectUrl,
      };
    } catch {
      return {
        success: false,
        errorCode: 'NETWORK_ERROR',
        errorMessage: 'Unable to reach the authentication server. Verify station network connectivity and try again.',
      };
    }
  }
}

/**
 * Development-only placeholder authentication service.
 * Does NOT invent successful authentication or accept hardcoded credentials.
 * Returns a deterministic configuration notice after exercising the async loading state.
 */
class DevelopmentAuthService implements AuthService {
  readonly isConfigured = false;
  readonly modeLabel = 'development-unconfigured';

  async signIn(_credentials: SignInCredentials): Promise<AuthResult> {
    await new Promise((resolve) => setTimeout(resolve, 850));

    return {
      success: false,
      errorCode: 'NOT_CONFIGURED',
      errorMessage:
        'Authentication provider is not configured in this development environment. Configure VITE_AUTH_API_URL or bind an identity provider to sign in.',
    };
  }
}

export function createAuthService(): AuthService {
  const configuredEndpoint = import.meta.env.VITE_AUTH_API_URL?.trim();
  if (configuredEndpoint) {
    return new ApiAuthService(configuredEndpoint);
  }
  return new DevelopmentAuthService();
}

export const authService: AuthService = createAuthService();
