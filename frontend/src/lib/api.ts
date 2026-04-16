const API_BASE = 'http://localhost:8081/api';

/**
 * Native Fetch Wrapper resolving API calls identically to Axios instances,
 * automatically carrying Bearer tokens and trapping 401s.
 */
async function fetchClient(endpoint: string, options: RequestInit = {}) {
  // Grab token from localStorage if in a browser environment
  let token = null;
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('jwt_token');
  }

  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('jwt_token');
        window.location.href = '/login';
      }
    }
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'API request failed');
  }

  // Fallback for 204 No Content
  if (response.status === 204) return null;

  return response.json();
}

export const api = {
  get: (url: string) => fetchClient(url, { method: 'GET' }),
  post: (url: string, data: any) => fetchClient(url, { body: JSON.stringify(data), method: 'POST' }),
  put: (url: string, data: any) => fetchClient(url, { body: JSON.stringify(data), method: 'PUT' }),
  delete: (url: string) => fetchClient(url, { method: 'DELETE' })
};
