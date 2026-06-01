import { Metadata } from 'next';
import Link from 'next/link';
import { SERVICE_CATEGORIES } from '@/lib/api/services';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Expat Services — Trusted Providers in the Philippines',
  description: 'Verified relocation consultants, immigration lawyers, real estate brokers, drivers, cleaners, and more for expats in the Philippines.',
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <span className="gold-line" />
        <h1 className="font-display text-4xl font-bold text-navy-900 mb-3">Trusted Expat Services</h1>
        <p className="text-gray-500 text-lg max-w-2xl">Verified service providers specifically vetted for expats and foreigners in the Philippines.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICE_CATEGORIES.map((cat) => (
          <Link key={cat.slug} href={`/services/${cat.slug}`} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow group">
            <h2 className="font-semibold text-navy-900 mb-2 group-hover:text-gold transition-colors">{cat.label}</h2>
            <p className="text-sm text-gray-500 mb-4">Find verified {cat.label.toLowerCase()} providers across major expat cities.</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-900 group-hover:text-gold transition-colors">
              Browse providers <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
