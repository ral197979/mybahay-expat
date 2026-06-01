import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getExpatListings, getListingById } from '@/lib/api/listings';
import { getCities, getCityBySlug } from '@/lib/api/cities';
import { coreApi } from '@/lib/api-client';

vi.mock('@/lib/api-client', () => ({
  coreApi: { get: vi.fn(), post: vi.fn() },
}));

describe('Listings API', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns mock data on error', async () => {
    vi.mocked(coreApi.get).mockRejectedValue(new Error('Network error'));
    const listings = await getExpatListings();
    expect(listings.length).toBeGreaterThan(0);
    expect(listings[0]).toHaveProperty('id');
  });

  it('returns listing by id from mock on error', async () => {
    vi.mocked(coreApi.get).mockRejectedValue(new Error('not found'));
    const listing = await getListingById('1');
    expect(listing).toBeTruthy();
  });

  it('returns null for unknown id on error', async () => {
    vi.mocked(coreApi.get).mockRejectedValue(new Error('not found'));
    const listing = await getListingById('nonexistent-999');
    expect(listing).toBeNull();
  });
});

describe('Cities API', () => {
  it('returns mock cities on error', async () => {
    vi.mocked(coreApi.get).mockRejectedValue(new Error('Network error'));
    const cities = await getCities();
    expect(cities.length).toBeGreaterThan(0);
    expect(cities[0]).toHaveProperty('slug');
    expect(cities[0]).toHaveProperty('expatScore');
  });

  it('finds city by slug from mock', async () => {
    vi.mocked(coreApi.get).mockRejectedValue(new Error('not found'));
    const city = await getCityBySlug('bgc');
    expect(city).toBeTruthy();
    expect(city?.city).toContain('BGC');
  });

  it('returns null for unknown slug', async () => {
    vi.mocked(coreApi.get).mockRejectedValue(new Error('not found'));
    const city = await getCityBySlug('unknown-xyz');
    expect(city).toBeNull();
  });
});
