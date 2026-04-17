const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5050/api';

const buildHeaders = (options: RequestInit): HeadersInit => {
  const headers = new Headers(options.headers ?? {});
  const token = localStorage.getItem('bugflow_token');
  const isFormData = options.body instanceof FormData;

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  if (!isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return headers;
};

const parseErrorBody = async (response: Response): Promise<string | null> => {
  const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';

  if (contentType.includes('application/json')) {
    const payload = (await response.json().catch(() => null)) as { message?: unknown } | null;
    if (payload && typeof payload.message === 'string' && payload.message.trim()) {
      return payload.message;
    }
    return null;
  }

  const text = await response.text().catch(() => '');
  return text.trim() || null;
};

export const http = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  let response: Response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: buildHeaders(options)
    });
  } catch {
    throw new Error('Unable to connect to the server. Please check your network and try again.');
  }

  if (!response.ok) {
    const message = await parseErrorBody(response);
    throw new Error(message ?? `Request failed with status ${response.status}`);
  }

  const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
  if (response.status === 204 || !contentType) {
    return undefined as T;
  }

  if (contentType.includes('application/json')) {
    return response.json() as Promise<T>;
  }

  return (await response.text()) as T;
};
