import { coreApi } from '../api-client';

export interface ExpatListing {
  id: string;
  title: string;
  price: number;
  listingType: string;
  city: string;
  province: string;
  bedrooms: number;
  bathrooms: number;
  floorArea: number;
  images: { url: string; isPrimary: boolean }[];
  furnished?: boolean;
  fiberInternetReady?: boolean;
  backupPower?: boolean;
  verified?: boolean;
  expatScore?: number;
  trustScore?: number;
  broker?: { name: string; phone: string; avatar?: string };
  nearHospital?: boolean;
  nearAirport?: boolean;
  petFriendly?: boolean;
  shortTermAllowed?: boolean;
}

export interface ListingFilters {
  city?: string;
  furnished?: boolean;
  verified?: boolean;
  fiberInternetReady?: boolean;
  backupPower?: boolean;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  page?: number;
  limit?: number;
}

export async function getExpatListings(filters: ListingFilters = {}): Promise<ExpatListing[]> {
  try {
    const { data } = await coreApi.get('/api/v1/expats/listings', {
      params: { audience: 'EXPAT', ...filters },
    });
    return data.data ?? data ?? [];
  } catch {
    return MOCK_LISTINGS;
  }
}

export async function getListingById(id: string): Promise<ExpatListing | null> {
  try {
    const { data } = await coreApi.get(`/api/v1/property/${id}`);
    return data.data ?? data;
  } catch {
    return MOCK_LISTINGS.find((l) => l.id === id) ?? null;
  }
}

// Fallback mock data for when core API is unavailable
export const MOCK_LISTINGS: ExpatListing[] = [
  {
    id: '1', title: 'Fully Furnished 2BR Condo in BGC', price: 55000,
    listingType: 'FOR_RENT', city: 'BGC', province: 'Metro Manila',
    bedrooms: 2, bathrooms: 2, floorArea: 75,
    images: [{ url: '/placeholder-property.jpg', isPrimary: true }],
    furnished: true, fiberInternetReady: true, backupPower: true,
    verified: true, expatScore: 92, trustScore: 88,
    broker: { name: 'Maria Santos', phone: '+63917 123 4567' },
    nearHospital: true, nearAirport: false, petFriendly: false, shortTermAllowed: false,
  },
  {
    id: '2', title: 'Modern Studio with Fiber Internet — Cebu IT Park', price: 28000,
    listingType: 'FOR_RENT', city: 'Cebu City', province: 'Cebu',
    bedrooms: 0, bathrooms: 1, floorArea: 35,
    images: [{ url: '/placeholder-property.jpg', isPrimary: true }],
    furnished: true, fiberInternetReady: true, backupPower: true,
    verified: true, expatScore: 88, trustScore: 85,
    broker: { name: 'Jose Reyes', phone: '+63918 234 5678' },
    nearHospital: false, nearAirport: false, petFriendly: true, shortTermAllowed: true,
  },
  {
    id: '3', title: 'Spacious 3BR House in Dumaguete with Garden', price: 35000,
    listingType: 'FOR_RENT', city: 'Dumaguete', province: 'Negros Oriental',
    bedrooms: 3, bathrooms: 2, floorArea: 120,
    images: [{ url: '/placeholder-property.jpg', isPrimary: true }],
    furnished: true, fiberInternetReady: true, backupPower: false,
    verified: true, expatScore: 85, trustScore: 82,
    broker: { name: 'Ana Cruz', phone: '+63919 345 6789' },
    nearHospital: true, nearAirport: false, petFriendly: true, shortTermAllowed: false,
  },
];
