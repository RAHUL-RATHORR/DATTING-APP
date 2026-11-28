import { Platform } from 'react-native';

export type VipPlan = 'free' | 'monthly' | 'yearly' | 'lifetime';

export interface BackendUser {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  relationshipGoal: string;
  interests: string[];
  vipPlan: VipPlan;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthPayload {
  user: BackendUser;
  token: string;
}

export interface HealthPayload {
  status: 'ok';
  service: string;
  database: 'disconnected' | 'connected' | 'connecting' | 'disconnecting';
  uptimeSeconds: number;
  timestamp: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  username?: string;
  bio?: string;
  relationshipGoal?: string;
  interests?: string[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  error: {
    code: string;
    details?: unknown;
  };
}

export class ApiRequestError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(
    message: string,
    statusCode: number,
    code = 'API_ERROR',
    details?: unknown
  ) {
    super(message);
    this.name = 'ApiRequestError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

const DEFAULT_TIMEOUT_MS = 15000;

function getDefaultBaseUrl(): string {
  const configured = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  return Platform.OS === 'android'
    ? 'http://10.0.2.2:5000/api'
    : 'http://localhost:5000/api';
}

let apiBaseUrl = getDefaultBaseUrl();
let accessToken: string | null = null;

export function setApiBaseUrl(url: string): void {
  apiBaseUrl = url.trim().replace(/\/+$/, '');
}

export function getApiBaseUrl(): string {
  return apiBaseUrl;
}

export function setAuthToken(token: string | null): void {
  accessToken = token;
}

export function getAuthToken(): string | null {
  return accessToken;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  token?: string | null;
  timeoutMs?: number;
  signal?: AbortSignal;
}

async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<ApiSuccessResponse<T>> {
  const {
    method = 'GET',
    body,
    token = accessToken,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal,
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const forwardAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      controller.abort();
    } else {
      signal.addEventListener('abort', forwardAbort, { once: true });
    }
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const response = await fetch(`${apiBaseUrl}${normalizedPath}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const rawText = await response.text();
    let parsed: unknown = null;

    if (rawText) {
      try {
        parsed = JSON.parse(rawText);
      } catch {
        throw new ApiRequestError(
          'Server returned an invalid JSON response',
          response.status,
          'INVALID_RESPONSE'
        );
      }
    }

    if (!response.ok) {
      const errBody = parsed as Partial<ApiErrorResponse> | null;
      throw new ApiRequestError(
        errBody?.message || `Request failed with status ${response.status}`,
        response.status,
        errBody?.error?.code || 'REQUEST_FAILED',
        errBody?.error?.details
      );
    }

    const successBody = parsed as Partial<ApiSuccessResponse<T>> | null;
    if (!successBody || successBody.success !== true) {
      throw new ApiRequestError(
        'Unexpected API response shape',
        response.status,
        'INVALID_RESPONSE'
      );
    }

    return successBody as ApiSuccessResponse<T>;
  } catch (error) {
    if (error instanceof ApiRequestError) {
      throw error;
    }
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiRequestError('Request timed out', 408, 'REQUEST_TIMEOUT');
    }
    const message =
      error instanceof Error ? error.message : 'Network request failed';
    throw new ApiRequestError(message, 0, 'NETWORK_ERROR');
  } finally {
    clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', forwardAbort);
    }
  }
}

export const apiService = {
  checkHealth(signal?: AbortSignal) {
    return request<HealthPayload>('/health', { signal });
  },

  register(payload: RegisterRequest, signal?: AbortSignal) {
    return request<AuthPayload>('/auth/register', {
      method: 'POST',
      body: payload,
      token: null,
      signal,
    });
  },

  login(payload: LoginRequest, signal?: AbortSignal) {
    return request<AuthPayload>('/auth/login', {
      method: 'POST',
      body: payload,
      token: null,
      signal,
    });
  },

  getCurrentUser(token?: string, signal?: AbortSignal) {
    return request<{ user: BackendUser }>('/auth/me', {
      method: 'GET',
      token: token ?? accessToken,
      signal,
    });
  },

  logout(token?: string, signal?: AbortSignal) {
    return request<{ loggedOut: boolean }>('/auth/logout', {
      method: 'POST',
      token: token ?? accessToken,
      signal,
    });
  },
};
