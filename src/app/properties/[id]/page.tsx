import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getListingById } from '@/lib/api/listings';
import { TrustBadge, ScoreBadge } from '@/components/ui/TrustBadge';
import { ScoreBar } from '@/components/ui/ScoreBar';
import { Wifi, Zap, PawPrint, BedDouble, Bath, Ruler, Phone, ArrowRight, Clock } from 'lucide-react';

import { MOCK_LISTINGS } from '@/lib/api/listings';

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return MOCK_LISTINGS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getListingById(params.id);
  if (!listing) return { title: 'Property Not Found' };
  return {
    title: listing.title,
    description: `${listing.bedrooms === 0 ? 'Studio' : `${listing.bedrooms}BR`} in ${listing.city} — ₱${listing.price.toLocaleString()}/mo. Verified expat-friendly rental in the Philippines.`,
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const listing = await getListingById(params.id);
  if (!listing) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Gallery */}
          <div className="grid grid-cols-1 gap-2 mb-8">
            <div className="h-80 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
              {listing.images[0]?.url && !listing.images[0].url.startsWith('/placeholder')
                ? <img src={listing.images[0].url} alt={listing.title} className="w-full h-full object-cover rounded-xl" />
                : <span className="text-sm">Property Photo</span>
              }
            </div>
            {listing.images.length > 1 && (
              <div className="grid grid-cols-2 gap-2">
                {listing.images.slice(1, 3).map((img, i) => (
                  <div key={i} className="h-40 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm">
                    Photo {i + 2}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Title & badges */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mb-3">
              <TrustBadge verified={listing.verified} size="md" />
              {listing.expatScore && <ScoreBadge score={listing.expatScore} />}
              <span className="inline-flex items-center text-xs bg-navy-50 text-navy-900 border border-navy-100 rounded-full px-2 py-0.5 font-medium">
                {listing.listingType.replace('_', ' ')}
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-navy-900 mb-2">{listing.title}</h1>
            <p className="text-gray-500">{listing.city}, {listing.province}</p>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-3 gap-4 bg-white rounded-xl border border-gray-100 p-6 mb-6">
            <div className="text-center">
              <BedDouble size={20} className="mx-auto mb-1 text-navy-900" />
              <div className="font-semibold text-navy-900">{listing.bedrooms === 0 ? 'Studio' : listing.bedrooms}</div>
              <div className="text-xs text-gray-500">Bedrooms</div>
            </div>
            <div className="text-center">
              <Bath size={20} className="mx-auto mb-1 text-navy-900" />
              <div className="font-semibold text-navy-900">{listing.bathrooms}</div>
              <div className="text-xs text-gray-500">Bathrooms</div>
            </div>
            <div className="text-center">
              <Ruler size={20} className="mx-auto mb-1 text-navy-900" />
              <div className="font-semibold text-navy-900">{listing.floorArea}</div>
              <div className="text-xs text-gray-500">sqm</div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
            <h2 className="font-display text-xl font-bold text-navy-900 mb-4">Features</h2>
            <div className="flex flex-wrap gap-3">
              {listing.furnished && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700">
                  Furnished
                </span>
              )}
              {listing.fiberInternetReady && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-blue-50 border border-blue-200 rounded-lg px-3 py-1.5 text-blue-700">
                  <Wifi size={14} /> Fiber Internet Ready
                </span>
              )}
              {listing.backupPower && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-1.5 text-yellow-700">
                  <Zap size={14} /> Backup Power / Generator
                </span>
              )}
              {listing.petFriendly && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-green-50 border border-green-200 rounded-lg px-3 py-1.5 text-green-700">
                  <PawPrint size={14} /> Pet Friendly
                </span>
              )}
              {listing.shortTermAllowed && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-purple-50 border border-purple-200 rounded-lg px-3 py-1.5 text-purple-700">
                  <Clock size={14} /> Short-Term OK
                </span>
              )}
              {listing.nearHospital && (
                <span className="inline-flex items-center gap-1.5 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 text-red-700">
                  Near Hospital
                </span>
              )}
            </div>
          </div>

          {/* Trust score */}
          {listing.trustScore && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-display text-xl font-bold text-navy-900 mb-4">Trust & Expat Scores</h2>
              <div className="space-y-4">
                <ScoreBar label="Overall Trust Score" value={listing.trustScore} />
                {listing.expatScore && <ScoreBar label="Expat Suitability Score" value={listing.expatScore} />}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Price */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="text-3xl font-bold text-navy-900 mb-1">
              ₱{listing.price.toLocaleString()}
              <span className="text-base font-normal text-gray-500">/mo</span>
            </div>
            <p className="text-sm text-gray-500 mb-5">{listing.city}, {listing.province}</p>
            <Link href="/concierge" className="block w-full text-center bg-gold text-navy-900 font-bold py-3 rounded-lg hover:bg-gold-light transition-colors mb-3">
              Book Concierge Help
            </Link>
            <p className="text-xs text-gray-400 text-center">Free 30-min consultation included</p>
          </div>

          {/* Broker */}
          {listing.broker && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-navy-900 mb-4">Listed By</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-navy-50 flex items-center justify-center text-navy-900 font-bold text-sm">
                  {listing.broker.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-navy-900 text-sm">{listing.broker.name}</div>
                  <div className="text-xs text-gray-500">Verified Broker</div>
                </div>
              </div>
              <a
                href={`tel:${listing.broker.phone}`}
                className="flex items-center gap-2 w-full text-center border border-navy-900 text-navy-900 font-semibold py-2.5 rounded-lg hover:bg-navy-900 hover:text-white transition-colors text-sm justify-center"
              >
                <Phone size={14} />
                {listing.broker.phone}
              </a>
            </div>
          )}

          {/* CTA */}
          <div className="bg-navy-900 rounded-xl p-6 text-white">
            <h3 className="font-display text-lg font-bold mb-2">Need help with this rental?</h3>
            <p className="text-sm text-gray-300 mb-4">Our concierge can negotiate the lease, review the contract, and set up utilities for you.</p>
            <Link href="/concierge" className="inline-flex items-center gap-1 text-gold font-semibold text-sm hover:text-gold-light transition-colors">
              Learn about Concierge <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
