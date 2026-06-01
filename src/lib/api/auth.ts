import { coreApi } from '../api-client';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export async function getCurrentUser(token: string): Promise<AuthUser | null> {
  try {
    const { data } = await coreApi.get('/api/v1/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data.data ?? data;
  } catch {
    return null;
  }
}
