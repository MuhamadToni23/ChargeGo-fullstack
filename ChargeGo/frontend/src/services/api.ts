import type { PaginatedStations, Station, StationInput, User } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const TOKEN_KEY = 'chargego_access_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStore.get();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || `Request gagal (${response.status})`);
  return body as T;
}

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    request<User>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: { email: string; password: string }) =>
    request<{ accessToken: string; user: User }>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
};

export const stationApi = {
  list: (params: URLSearchParams) => request<PaginatedStations>(`/stations?${params.toString()}`),
  create: (data: StationInput) => request<Station>('/stations', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<StationInput>) =>
    request<Station>(`/stations/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  remove: (id: string) => request<{ message: string }>(`/stations/${id}`, { method: 'DELETE' }),
};
