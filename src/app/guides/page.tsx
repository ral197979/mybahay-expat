import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Expat Guides — Moving & Living in the Philippines',
  description: 'Comprehensive guides for expats moving to the Philippines. Visas, banking, healthcare, SIM cards, renting, and more.',
};

const GUIDES = [
  {
    slug: 'srrv-retirement-visa',
    title: 'How to Get a Retirement Visa (SRRV) in the Philippines',
    description: 'A complete step-by-step guide to obtaining the Special Resident Retiree\'s Visa — the most popular long-stay visa for foreign retirees.',
    category: 'Visas & Immigration',
    readTime: '8 min read',
  },
  {
    slug: 'best-cities-expats',
    title: 'Best Cities for Expats in the Philippines (2025)',
    description: 'An honest comparison of BGC, Makati, Cebu, Dumaguete, Clark, and Davao — scored for safety, cost, internet, and expat community.',
    category: 'City Guides',
    readTime: '10 min read',
  },
  {
    slug: 'renting-philippines-guide',
    title: 'Complete Guide to Renting in the Philippines as a Foreigner',
    description: 'Lease terms, deposit norms, condo rules, broker commissions, and red flags — everything you need before signing a Philippine rental contract.',
    category: 'Housing',
    readTime: '9 min read',
  },
  {
    slug: 'banking-philippines',
    title: 'Philippine Banking for Expats',
    description: 'How to open a bank account as a foreigner, which banks are expat-friendly, how to receive international transfers, and mobile banking options.',
    category: 'Finance',
    readTime: '7 min read',
  },
  {
    slug: 'sim-card-philippines',
    title: 'Getting a SIM Card in the Philippines',
    description: 'SIM registration requirements, Globe vs Smart vs DITO comparison, eSIM options, and how to get fast LTE or fiber internet.',
    category: 'Connectivity',
    readTime: '5 min read',
  },
  {
    slug: 'healthcare-philippines',
    title: 'Healthcare in the Philippines for Expats',
    description: 'International hospitals, health insurance options, PhilHealth enrollment, medical costs, and finding English-speaking doctors.',
    category: 'Health',
    readTime: '8 min read',
  },
];

export default function GuidesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <span className="gold-line" />
        <h1 className="font-display text-4xl font-bold text-navy-900 mb-3">Expat Guides</h1>
        <p className="text-gray-500 text-lg max-w-2xl">Practical, up-to-date guides written specifically for foreigners moving to the Philippines.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GUIDES.map((guide) => (
          <Link key={guide.slug} href={`/guides/${guide.slug}`} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow group">
            <div className="text-xs font-semibold text-gold uppercase tracking-wide mb-2">{guide.category}</div>
            <h2 className="font-display text-xl font-bold text-navy-900 mb-3 group-hover:text-gold transition-colors leading-snug">{guide.title}</h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">{guide.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">{guide.readTime}</span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-900 group-hover:text-gold transition-colors">
                Read guide <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
