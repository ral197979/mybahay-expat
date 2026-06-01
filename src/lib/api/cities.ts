import { coreApi } from '../api-client';

export interface ExpatCity {
  id: string;
  slug: string;
  city: string;
  province: string;
  region: string;
  expatScore: number;
  retirementScore: number;
  digitalNomadScore: number;
  familyScore: number;
  safetyScore: number;
  healthcareAccessScore: number;
  internetReliabilityScore: number;
  powerReliabilityScore: number;
  floodRiskScore: number;
  costOfLivingEstimate: number;
  commonExpatsFrom: string[];
  bestFor: string[];
  drawbacks: string[];
  nearbyHospitals: string[];
  nearbyAirports: string[];
  coworkingOptions: string[];
  visaNotes?: string;
  lifestyleSummary?: string;
}

export async function getCities(): Promise<ExpatCity[]> {
  try {
    const { data } = await coreApi.get('/api/v1/expats/cities');
    return data.data ?? data ?? [];
  } catch {
    return MOCK_CITIES;
  }
}

export async function getCityBySlug(slug: string): Promise<ExpatCity | null> {
  try {
    const { data } = await coreApi.get(`/api/v1/expats/cities/${slug}`);
    return data.data ?? data;
  } catch {
    return MOCK_CITIES.find((c) => c.slug === slug) ?? null;
  }
}

export const MOCK_CITIES: ExpatCity[] = [
  {
    id: '1', slug: 'bgc', city: 'BGC (Bonifacio Global City)', province: 'Taguig', region: 'NCR',
    expatScore: 94, retirementScore: 72, digitalNomadScore: 96, familyScore: 88, safetyScore: 92,
    healthcareAccessScore: 95, internetReliabilityScore: 95, powerReliabilityScore: 90,
    floodRiskScore: 15, costOfLivingEstimate: 1800,
    commonExpatsFrom: ['USA', 'South Korea', 'Australia', 'Japan', 'UK'],
    bestFor: ['Digital nomads', 'Young professionals', 'Corporate expats', 'Families'],
    drawbacks: ['High cost of living', 'Traffic congestion', 'Limited green space'],
    nearbyHospitals: ['St. Luke\'s Medical Center BGC', 'Bonifacio Global City Hospital'],
    nearbyAirports: ['NAIA Terminal 1 (30 min)', 'NAIA Terminal 3 (25 min)'],
    coworkingOptions: ['WeWork BGC', 'KMC Solutions', 'ClockIn', 'Regus BGC'],
    visaNotes: 'SRRV, 9(a) tourist visa, ACR I-Card available. 47E retiree visas common.',
    lifestyleSummary: 'BGC is the most cosmopolitan district in the Philippines. World-class malls, international restaurants, safe walkable streets, and the highest concentration of expat professionals in the country.',
  },
  {
    id: '2', slug: 'makati', city: 'Makati', province: 'Metro Manila', region: 'NCR',
    expatScore: 90, retirementScore: 75, digitalNomadScore: 88, familyScore: 82, safetyScore: 85,
    healthcareAccessScore: 96, internetReliabilityScore: 88, powerReliabilityScore: 88,
    floodRiskScore: 20, costOfLivingEstimate: 1600,
    commonExpatsFrom: ['USA', 'South Korea', 'Japan', 'UK', 'Canada'],
    bestFor: ['Business travelers', 'Retirees', 'Finance professionals', 'Long-term renters'],
    drawbacks: ['Older infrastructure in some areas', 'Traffic', 'Some flood-prone streets'],
    nearbyHospitals: ['Makati Medical Center', 'Cardinal Santos Medical Center'],
    nearbyAirports: ['NAIA Terminal 3 (20 min)'],
    coworkingOptions: ['GoWork Makati', 'Regus Ayala', 'One Ayala CoWork'],
    visaNotes: 'Major expat hub. Multiple visa agents available. SRRV processing center nearby.',
    lifestyleSummary: 'Makati is the financial heart of the Philippines with the best concentration of hospitals, banks, and embassies. The Poblacion area offers vibrant nightlife while Salcedo and Legaspi are quiet and walkable.',
  },
  {
    id: '3', slug: 'cebu-it-park', city: 'Cebu IT Park', province: 'Cebu', region: 'Central Visayas',
    expatScore: 88, retirementScore: 80, digitalNomadScore: 92, familyScore: 80, safetyScore: 84,
    healthcareAccessScore: 88, internetReliabilityScore: 92, powerReliabilityScore: 85,
    floodRiskScore: 10, costOfLivingEstimate: 1100,
    commonExpatsFrom: ['USA', 'Australia', 'Germany', 'UK', 'Japan'],
    bestFor: ['Digital nomads', 'Tech workers', 'Retirees', 'Beach lovers'],
    drawbacks: ['Limited nightlife vs Manila', 'Some infrastructure gaps', 'Typhoon risk'],
    nearbyHospitals: ['Chong Hua Hospital', 'Cebu Doctors\' University Hospital'],
    nearbyAirports: ['Mactan-Cebu International Airport (30 min)'],
    coworkingOptions: ['i2 Business Center', 'Crown Regency IT Park', 'ASPACE Cebu'],
    visaNotes: 'BI Cebu office on Osmena Blvd. SRRV available. Retirement Authority satellite office.',
    lifestyleSummary: 'Cebu IT Park is the tech and BPO hub of the Visayas. High-speed fiber everywhere, excellent restaurants, and 2 hours from world-class dive sites. Lower cost than Manila with similar quality of life.',
  },
  {
    id: '4', slug: 'dumaguete', city: 'Dumaguete', province: 'Negros Oriental', region: 'Central Visayas',
    expatScore: 85, retirementScore: 95, digitalNomadScore: 78, familyScore: 82, safetyScore: 90,
    healthcareAccessScore: 80, internetReliabilityScore: 78, powerReliabilityScore: 78,
    floodRiskScore: 12, costOfLivingEstimate: 750,
    commonExpatsFrom: ['USA', 'Germany', 'Australia', 'Netherlands', 'Canada'],
    bestFor: ['Retirees', 'Long-term expats', 'Budget-conscious expats', 'Divers'],
    drawbacks: ['Slow internet in some areas', 'Limited luxury options', 'Smaller city'],
    nearbyHospitals: ['Negros Oriental Provincial Hospital', 'Holy Child Hospital'],
    nearbyAirports: ['Sibulan Airport (5 min)', 'Cebu Airport (ferry + 1 hr)'],
    coworkingOptions: ['Silliman University Library', 'Café coworking options'],
    visaNotes: 'Very popular with SRRV retirees. Large expat community with established support networks.',
    lifestyleSummary: 'Dumaguete is called the "City of Gentle People" for good reason. One of the most popular retirement destinations for Westerners due to its low cost of living, walkable city center, and proximity to Apo Island.',
  },
  {
    id: '5', slug: 'clark', city: 'Clark (Angeles)', province: 'Pampanga', region: 'Central Luzon',
    expatScore: 82, retirementScore: 88, digitalNomadScore: 72, familyScore: 80, safetyScore: 85,
    healthcareAccessScore: 85, internetReliabilityScore: 82, powerReliabilityScore: 88,
    floodRiskScore: 15, costOfLivingEstimate: 900,
    commonExpatsFrom: ['USA', 'Australia', 'UK', 'Canada', 'South Korea'],
    bestFor: ['US military veterans', 'Retirees', 'Golfers', 'Families'],
    drawbacks: ['Entertainment-heavy area', 'Some infrastructure limitations', 'Heat'],
    nearbyHospitals: ['Angeles University Foundation Medical Center', 'Baguio General Hospital (2hrs)'],
    nearbyAirports: ['Clark International Airport (15 min)'],
    coworkingOptions: ['Clark Freeport Zone offices', 'Limited coworking'],
    visaNotes: 'SRRV popular. Direct flights to many Asian cities via Clark Airport.',
    lifestyleSummary: 'Clark is a former US air base now transformed into a freeport zone. Low prices, big expat community, direct flights to Asia, and access to golf courses and casino resorts.',
  },
  {
    id: '6', slug: 'davao', city: 'Davao', province: 'Davao del Sur', region: 'Davao Region',
    expatScore: 80, retirementScore: 84, digitalNomadScore: 76, familyScore: 85, safetyScore: 88,
    healthcareAccessScore: 86, internetReliabilityScore: 80, powerReliabilityScore: 82,
    floodRiskScore: 10, costOfLivingEstimate: 850,
    commonExpatsFrom: ['USA', 'Japan', 'Australia', 'South Korea'],
    bestFor: ['Families', 'Retirees', 'Nature lovers', 'Business owners'],
    drawbacks: ['Far from Manila', 'Limited nightlife', 'Typhoon-free but volcano risk'],
    nearbyHospitals: ['Davao Doctors Hospital', 'Southern Philippines Medical Center'],
    nearbyAirports: ['Francisco Bangoy International Airport (30 min)'],
    coworkingOptions: ['Abreeza Mall coworking', 'SM Lanang offices'],
    visaNotes: 'Outside typhoon belt. SRRV available via Bureau of Immigration Davao.',
    lifestyleSummary: 'Davao is Mindanao\'s cleanest, safest city. Access to Mt. Apo trekking, world-class durian, and one of the lowest crime rates in the Philippines.',
  },
];
