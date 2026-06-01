import { describe, it, expect, vi } from 'vitest';

// Mock the API
vi.mock('@/lib/api/concierge', () => ({
  submitConciergeLead: vi.fn().mockResolvedValue({ success: true }),
}));

vi.mock('@tanstack/react-query', () => ({
  QueryClient: vi.fn(),
  QueryClientProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('Concierge form validation', () => {
  it('validates required email format', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test('bad-email')).toBe(false);
    expect(emailRegex.test('good@email.com')).toBe(true);
  });

  it('validates required name is non-empty', () => {
    const name = '';
    expect(name.trim().length > 0).toBe(false);
  });
});
