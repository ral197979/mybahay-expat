import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getServiceProviders, SERVICE_CATEGORIES } from '@/lib/api/services';
import { TrustBadge } from '@/components/ui/TrustBadge';
import { Star, MapPin, Globe, Clock, ArrowRight } from 'lucide-react';

interface Props { params: { category: string } }

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = SERVICE_CATEGORIES.find((c) => c.slug === params.category);
  if (!cat) return { title: 'Service Not Found' };
  return {
    title: `${cat.label} — Expat Services Philippines`,
    description: `Verified ${cat.label.toLowerCase()} providers for expats in the Philippines. Trust-scored and reviewed.`,
  };
}

export default async function ServiceCategoryPage({ params }: Props) {
  const cat = SERVICE_CATEGORIES.find((c) => c.slug === params.category);
  if (!cat) notFound();

  const providers = await getServiceProviders(params.category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link href="/services" className="text-sm text-gray-500 hover:text-navy-900 transition-colors mb-4 block">← All Services</Link>
        <span className="gold-line" />
        <h1 className="font-display text-4xl font-bold text-navy-900 mb-2">{cat.label}</h1>
        <p className="text-gray-500">Verified providers for expats in the Philippines.</p>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
        {SERVICE_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/services/${c.slug}`}
            className={`text-sm px-4 py-2 rounded-full border transition-colors whitespace-nowrap ${
              c.slug === params.category
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-gray-700 border-gray-200 hover:border-navy-900'
            }`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      {providers.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <p className="mb-4">No providers listed yet for this category.</p>
          <Link href="/concierge" className="inline-flex items-center gap-1 text-navy-900 font-semibold hover:text-gold">
            Contact our concierge for referrals <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {providers.map((p) => (
            <div key={p.id} className="bg-white rounded-xl border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="font-semibold text-navy-900 text-lg">{p.name}</h2>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} className={i < Math.floor(p.rating) ? 'text-gold fill-gold' : 'text-gray-200 fill-gray-200'} />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">{p.rating} · {p.completedJobs} jobs</span>
                  </div>
                </div>
                <TrustBadge verified={p.verified} size="sm" />
              </div>
              {p.description && <p className="text-sm text-gray-600 mb-4 leading-relaxed">{p.description}</p>}
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-gray-400" />
                  {p.cities.join(', ')}
                </div>
                <div className="flex items-center gap-2">
                  <Globe size={14} className="text-gray-400" />
                  {p.languages.join(', ')}
                </div>
                {p.responseTime && (
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-400" />
                    Responds in {p.responseTime}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between">
                {p.startingPrice !== undefined && p.startingPrice > 0 ? (
                  <span className="text-sm font-semibold text-navy-900">From ₱{p.startingPrice.toLocaleString()}</span>
                ) : (
                  <span className="text-sm text-gray-400">Price on request</span>
                )}
                <Link href="/concierge" className="text-sm font-semibold bg-navy-900 text-white px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                  Get in Touch
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
