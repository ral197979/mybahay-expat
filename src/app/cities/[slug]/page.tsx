import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCityBySlug } from '@/lib/api/cities';
import { getExpatListings } from '@/lib/api/listings';
import { ScoreBar } from '@/components/ui/ScoreBar';
import { ScoreBadge, TrustBadge } from '@/components/ui/TrustBadge';
import { ArrowRight, Hospital, Plane, Wifi as WifiIcon } from 'lucide-react';

import { MOCK_CITIES } from '@/lib/api/cities';

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return MOCK_CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = await getCityBySlug(params.slug);
  if (!city) return { title: 'City Not Found' };
  return {
    title: `${city.city} Expat Guide — Living, Cost & Visas`,
    description: `Complete expat guide to ${city.city}, Philippines. Expat score: ${city.expatScore}/100. Cost of living from $${city.costOfLivingEstimate}/mo. Retirement, nomad, and family scores inside.`,
  };
}

export default async function CityDetailPage({ params }: Props) {
  const city = await getCityBySlug(params.slug);
  if (!city) notFound();

  const nearby = await getExpatListings({ city: city.city, limit: 3 });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="gold-line" />
        <div className="flex flex-wrap items-start gap-4 mb-4">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-navy-900 mb-1">{city.city}</h1>
            <p className="text-gray-500 text-lg">{city.province} · {city.region}</p>
          </div>
          <ScoreBadge score={city.expatScore} />
        </div>
        {city.lifestyleSummary && (
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">{city.lifestyleSummary}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-8">
          {/* Scores */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="font-display text-2xl font-bold text-navy-900 mb-6">Livability Scores</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <ScoreBar label="Overall Expat Score" value={city.expatScore} />
              <ScoreBar label="Retirement" value={city.retirementScore} />
              <ScoreBar label="Digital Nomad" value={city.digitalNomadScore} />
              <ScoreBar label="Family" value={city.familyScore} />
              <ScoreBar label="Safety" value={city.safetyScore} />
              <ScoreBar label="Healthcare Access" value={city.healthcareAccessScore} />
              <ScoreBar label="Internet Reliability" value={city.internetReliabilityScore} />
              <ScoreBar label="Power Reliability" value={city.powerReliabilityScore} />
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Flood Risk Index (lower is better)</span>
                <span className="font-semibold text-gray-800">{city.floodRiskScore}/100</span>
              </div>
            </div>
          </div>

          {/* Best For / Drawbacks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-navy-900 mb-3">Best For</h3>
              <div className="flex flex-wrap gap-2">
                {city.bestFor.map((tag) => (
                  <span key={tag} className="text-sm bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-navy-900 mb-3">Things to Consider</h3>
              <div className="flex flex-wrap gap-2">
                {city.drawbacks.map((d) => (
                  <span key={d} className="text-sm bg-orange-50 text-orange-700 border border-orange-200 rounded-full px-3 py-1">{d}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Expats from */}
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h3 className="font-semibold text-navy-900 mb-3">Common Expat Nationalities</h3>
            <div className="flex flex-wrap gap-2">
              {city.commonExpatsFrom.map((c) => (
                <span key={c} className="text-sm bg-navy-50 text-navy-900 border border-navy-100 rounded-full px-3 py-1">{c}</span>
              ))}
            </div>
          </div>

          {/* Visa */}
          {city.visaNotes && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-navy-900 mb-2">Visa & Immigration Notes</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{city.visaNotes}</p>
              <Link href="/guides/srrv-retirement-visa" className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-navy-900 hover:text-gold transition-colors">
                Read SRRV visa guide <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* Nearby listings */}
          {nearby.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">Rentals in {city.city}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {nearby.map((l) => (
                  <div key={l.id} className="bg-white rounded-xl border border-gray-100 p-4">
                    <div className="h-24 bg-gray-100 rounded-lg mb-3 flex items-center justify-center text-gray-400 text-xs">Photo</div>
                    <p className="font-semibold text-sm text-navy-900 mb-1 leading-snug">{l.title}</p>
                    <p className="text-sm font-bold text-gold mb-2">₱{l.price.toLocaleString()}/mo</p>
                    <TrustBadge verified={l.verified} />
                    <Link href={`/properties/${l.id}`} className="block mt-2 text-xs text-center border border-navy-900 text-navy-900 py-1.5 rounded-lg hover:bg-navy-900 hover:text-white transition-colors">
                      View
                    </Link>
                  </div>
                ))}
              </div>
              <Link href={`/properties?city=${encodeURIComponent(city.city)}`} className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-navy-900 hover:text-gold transition-colors">
                View all rentals in {city.city} <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <div className="text-2xl font-bold text-navy-900 mb-1">${city.costOfLivingEstimate.toLocaleString()}<span className="text-sm font-normal text-gray-500">/mo est.</span></div>
            <p className="text-sm text-gray-500 mb-4">Estimated monthly cost of living</p>
            <Link href="/concierge" className="block w-full text-center bg-gold text-navy-900 font-bold py-3 rounded-lg hover:bg-gold-light transition-colors text-sm">
              Book Concierge for {city.city}
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2"><Hospital size={16} /> Hospitals</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              {city.nearbyHospitals.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2"><Plane size={16} /> Airports</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              {city.nearbyAirports.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>

          {city.coworkingOptions.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2"><WifiIcon size={16} /> Coworking</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                {city.coworkingOptions.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          )}

          <div className="bg-navy-900 rounded-xl p-6 text-white">
            <h3 className="font-display text-lg font-bold mb-2">Moving to {city.city}?</h3>
            <p className="text-sm text-gray-300 mb-4">Our concierge team has helped hundreds of expats settle in this city.</p>
            <Link href="/concierge" className="inline-flex items-center gap-1 text-gold font-semibold text-sm hover:text-gold-light">
              Get concierge help <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
