import { Metadata } from 'next';
import Link from 'next/link';
import { getCities } from '@/lib/api/cities';
import { ScoreBadge } from '@/components/ui/TrustBadge';
import { ScoreBar } from '@/components/ui/ScoreBar';

export const metadata: Metadata = {
  title: 'Expat City Guides — Philippines',
  description: 'Detailed guides for the top expat cities in the Philippines. Scored by safety, internet, healthcare, cost of living, and more.',
};

export default async function CitiesPage() {
  const cities = await getCities();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <span className="gold-line" />
        <h1 className="font-display text-4xl font-bold text-navy-900 mb-3">Expat City Guides</h1>
        <p className="text-gray-500 text-lg max-w-2xl">Every major expat destination in the Philippines, scored and reviewed for real-world livability.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cities.map((city) => (
          <div key={city.id} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">{city.city}</h2>
                <p className="text-sm text-gray-500">{city.province} · {city.region}</p>
              </div>
              <ScoreBadge score={city.expatScore} />
            </div>
            <div className="space-y-3 mb-5">
              <ScoreBar label="Retirement" value={city.retirementScore} />
              <ScoreBar label="Digital Nomad" value={city.digitalNomadScore} />
              <ScoreBar label="Family" value={city.familyScore} />
            </div>
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm text-gray-600">
                Est. cost: <span className="font-semibold text-navy-900">${city.costOfLivingEstimate.toLocaleString()}/mo</span>
              </div>
            </div>
            <Link href={`/cities/${city.slug}`} className="block w-full text-center bg-navy-900 text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-navy-800 transition-colors">
              View City Guide
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
