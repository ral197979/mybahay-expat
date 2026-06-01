'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { getExpatListings, ListingFilters } from '@/lib/api/listings';
import { MOCK_CITIES } from '@/lib/api/cities';
import { TrustBadge, ScoreBadge } from '@/components/ui/TrustBadge';
import { Wifi, Zap, PawPrint, BedDouble, Bath, Ruler } from 'lucide-react';

export default function PropertiesPage() {
  const [filters, setFilters] = useState<ListingFilters>({});

  const { data: listings = [], isLoading } = useQuery({
    queryKey: ['listings', filters],
    queryFn: () => getExpatListings(filters),
  });

  const toggle = (key: keyof ListingFilters, val: boolean) =>
    setFilters((f) => ({ ...f, [key]: f[key] ? undefined : val }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-2">Verified Expat Rentals</h1>
        <p className="text-gray-500">Filtered and scored for expat needs. All listings verified.</p>
      </div>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-72 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
              <select
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                value={filters.city ?? ''}
                onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value || undefined }))}
              >
                <option value="">All Cities</option>
                {MOCK_CITIES.map((c) => (
                  <option key={c.id} value={c.city}>{c.city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Bedrooms</label>
              <select
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                value={filters.bedrooms ?? ''}
                onChange={(e) => setFilters((f) => ({ ...f, bedrooms: e.target.value ? Number(e.target.value) : undefined }))}
              >
                <option value="">Any</option>
                <option value="0">Studio</option>
                <option value="1">1 BR</option>
                <option value="2">2 BR</option>
                <option value="3">3+ BR</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Budget (₱/mo)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  value={filters.minPrice ?? ''}
                  onChange={(e) => setFilters((f) => ({ ...f, minPrice: e.target.value ? Number(e.target.value) : undefined }))}
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  value={filters.maxPrice ?? ''}
                  onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value ? Number(e.target.value) : undefined }))}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Features</label>
              <div className="space-y-2">
                {[
                  { key: 'furnished' as const, label: 'Furnished' },
                  { key: 'fiberInternetReady' as const, label: 'Fiber Internet' },
                  { key: 'backupPower' as const, label: 'Backup Power' },
                  { key: 'verified' as const, label: 'Verified Only' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!filters[key]}
                      onChange={() => toggle(key, true)}
                      className="rounded border-gray-300 text-gold focus:ring-gold"
                    />
                    <span className="text-sm text-gray-700">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => setFilters({})}
              className="w-full text-sm text-gray-500 hover:text-navy-900 transition-colors"
            >
              Clear filters
            </button>
          </div>
        </aside>

        {/* Listings */}
        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 h-72 animate-pulse" />
              ))}
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center py-20 text-gray-500">No listings match your filters.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {listings.map((listing) => (
                <div key={listing.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                    {listing.images[0]?.url && !listing.images[0].url.startsWith('/placeholder')
                      ? <img src={listing.images[0].url} alt={listing.title} className="w-full h-full object-cover" />
                      : <span>Property Photo</span>
                    }
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-navy-900 text-sm leading-snug flex-1 mr-2">{listing.title}</h3>
                      {listing.expatScore && <ScoreBadge score={listing.expatScore} />}
                    </div>
                    <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                      <span>{listing.city}, {listing.province}</span>
                    </p>
                    <p className="text-lg font-bold text-navy-900 mb-3">
                      ₱{listing.price.toLocaleString()}<span className="text-sm font-normal text-gray-500">/mo</span>
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1"><BedDouble size={12} /> {listing.bedrooms === 0 ? 'Studio' : `${listing.bedrooms} BR`}</span>
                      <span className="flex items-center gap-1"><Bath size={12} /> {listing.bathrooms} BA</span>
                      <span className="flex items-center gap-1"><Ruler size={12} /> {listing.floorArea} sqm</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {listing.verified && <TrustBadge verified />}
                      {listing.fiberInternetReady && (
                        <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-2 py-0.5">
                          <Wifi size={10} /> Fiber
                        </span>
                      )}
                      {listing.backupPower && (
                        <span className="inline-flex items-center gap-1 text-xs bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-full px-2 py-0.5">
                          <Zap size={10} /> Backup Power
                        </span>
                      )}
                      {listing.petFriendly && (
                        <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 border border-green-200 rounded-full px-2 py-0.5">
                          <PawPrint size={10} /> Pet Friendly
                        </span>
                      )}
                    </div>
                    <Link href={`/properties/${listing.id}`} className="block w-full text-center bg-navy-900 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-navy-800 transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
