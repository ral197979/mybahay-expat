import { coreApi } from '../api-client';

export interface ServiceProvider {
  id: string;
  category: string;
  name: string;
  description?: string;
  cities: string[];
  languages: string[];
  responseTime?: string;
  rating: number;
  completedJobs: number;
  startingPrice?: number;
  verified: boolean;
  trustScore: number;
  contactEmail?: string;
}

export const SERVICE_CATEGORIES = [
  { slug: 'relocation-consultant', label: 'Relocation Consultant' },
  { slug: 'immigration-lawyer', label: 'Immigration Lawyer' },
  { slug: 'real-estate-broker', label: 'Real Estate Broker' },
  { slug: 'property-manager', label: 'Property Manager' },
  { slug: 'driver', label: 'Driver / Transportation' },
  { slug: 'airport-pickup', label: 'Airport Pickup' },
  { slug: 'cleaner', label: 'House Cleaner' },
  { slug: 'handyman', label: 'Handyman' },
  { slug: 'contractor', label: 'Contractor' },
  { slug: 'internet-installer', label: 'Internet Installer' },
  { slug: 'furniture-supplier', label: 'Furniture Supplier' },
  { slug: 'caregiver', label: 'Caregiver' },
  { slug: 'accountant', label: 'Accountant / Tax' },
  { slug: 'insurance-agent', label: 'Insurance Advisor' },
];

export async function getServiceProviders(category?: string): Promise<ServiceProvider[]> {
  try {
    const params = category ? { category } : {};
    const { data } = await coreApi.get('/api/v1/expats/services', { params });
    return data.data ?? data ?? [];
  } catch {
    return category
      ? MOCK_PROVIDERS.filter((p) => p.category === category)
      : MOCK_PROVIDERS;
  }
}

const MOCK_PROVIDERS: ServiceProvider[] = [
  {
    id: 'p1', category: 'relocation-consultant', name: 'Philippines Relocation Hub',
    description: 'Full-service relocation for expats and retirees. Airport welcome, condo hunting, utility setup.',
    cities: ['BGC', 'Makati', 'Cebu', 'Dumaguete'], languages: ['English', 'Filipino', 'Korean'],
    responseTime: '2 hours', rating: 4.9, completedJobs: 312, startingPrice: 25000,
    verified: true, trustScore: 95,
  },
  {
    id: 'p2', category: 'immigration-lawyer', name: 'Atty. Rosario Dela Cruz',
    description: 'SRRV, 9(a), ACR I-Card, and retirement visa specialists. 15 years experience.',
    cities: ['Manila', 'Cebu', 'Davao'], languages: ['English', 'Filipino'],
    responseTime: '24 hours', rating: 4.8, completedJobs: 145, startingPrice: 15000,
    verified: true, trustScore: 92,
  },
  {
    id: 'p3', category: 'real-estate-broker', name: 'Expat Property PH',
    description: 'PRC-licensed brokers specializing in expat condo leases and foreigner-compliant transactions.',
    cities: ['BGC', 'Makati', 'Cebu IT Park', 'Clark'], languages: ['English', 'Korean', 'Japanese'],
    responseTime: '4 hours', rating: 4.7, completedJobs: 228, startingPrice: 0,
    verified: true, trustScore: 90,
  },
  {
    id: 'p4', category: 'driver', name: 'John\'s Expat Transport',
    description: 'Reliable daily driver and airport transfer services for expats. English-speaking.',
    cities: ['BGC', 'Makati', 'Pasig'], languages: ['English', 'Filipino'],
    responseTime: '1 hour', rating: 4.8, completedJobs: 890, startingPrice: 800,
    verified: true, trustScore: 88,
  },
];
