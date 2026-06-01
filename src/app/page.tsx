import Link from 'next/link';
import { MOCK_CITIES } from '@/lib/api/cities';
import { ScoreBadge } from '@/components/ui/TrustBadge';
import { MapPin, CheckCircle, Star, Users, ArrowRight } from 'lucide-react';

const featuredCities = MOCK_CITIES.slice(0, 4);

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <span className="gold-line" />
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Move to the Philippines<br />with Confidence
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              Verified expat rentals, honest city guides, and dedicated concierge support — everything you need to make the Philippines your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Link href="/properties" className="inline-flex items-center justify-center gap-2 bg-gold text-navy-900 font-semibold px-8 py-4 rounded-lg hover:bg-gold-light transition-colors text-base">
                Find Properties
                <ArrowRight size={18} />
              </Link>
              <Link href="/cities" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-base">
                Explore Cities
              </Link>
            </div>
            <div className="flex flex-wrap gap-8">
              {[
                { icon: CheckCircle, label: '1,200+ verified listings' },
                { icon: MapPin, label: '12 expat cities covered' },
                { icon: Star, label: 'Expert concierge team' },
                { icon: Users, label: '8,000+ expats helped' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-gray-300">
                  <Icon size={16} className="text-gold" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-10">
          <span className="gold-line" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-3">Top Expat Cities</h2>
          <p className="text-gray-500 text-lg">Scored by safety, internet, healthcare, and cost of living.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCities.map((city) => (
            <Link key={city.id} href={`/cities/${city.slug}`} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-navy-900 group-hover:text-gold transition-colors">{city.city}</h3>
                  <p className="text-sm text-gray-500">{city.province}</p>
                </div>
                <ScoreBadge score={city.expatScore} />
              </div>
              <div className="text-sm text-gray-600 mb-4">
                From <span className="font-semibold text-navy-900">${city.costOfLivingEstimate.toLocaleString()}/mo</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {city.bestFor.slice(0, 2).map((tag) => (
                  <span key={tag} className="text-xs bg-navy-50 text-navy-900 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/cities" className="inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-gold transition-colors">
            View all city guides <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Why MyBahay Expat */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="gold-line mx-auto" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-3">Why Expats Choose MyBahay</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">We built this for expats, not landlords. Every feature is designed around your trust, safety, and peace of mind.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Verified Listings Only',
                desc: 'Every listing is reviewed for accuracy. No ghost listings, no bait-and-switch.',
                icon: '🔍',
              },
              {
                title: 'Expat Trust Scoring',
                desc: 'Proprietary scores for internet reliability, safety, healthcare, and expat friendliness.',
                icon: '📊',
              },
              {
                title: 'Relocation Support',
                desc: 'Step-by-step checklists covering visas, banking, SIM, healthcare, and more.',
                icon: '📋',
              },
              {
                title: 'Dedicated Concierge',
                desc: 'Real humans who know the Philippines. Airport pickup to lease negotiation.',
                icon: '🤝',
              },
            ].map((f) => (
              <div key={f.title} className="text-center p-6">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <span className="gold-line mx-auto" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-3">How It Works</h2>
          <p className="text-gray-500 text-lg">From research to move-in in three simple steps.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {[
            { step: '01', title: 'Choose Your City', desc: 'Browse our scored city guides to find the best fit for your lifestyle, budget, and visa goals.', href: '/cities', cta: 'Explore Cities' },
            { step: '02', title: 'Find a Verified Home', desc: 'Filter listings by fiber internet, backup power, furnished status, and expat score.', href: '/properties', cta: 'Browse Rentals' },
            { step: '03', title: 'Move with Support', desc: 'Use our relocation checklist or book a concierge to handle everything from visa to condo setup.', href: '/concierge', cta: 'Book Concierge' },
          ].map((s) => (
            <div key={s.step} className="bg-white rounded-xl border border-gray-100 p-8">
              <div className="text-5xl font-display font-bold text-gold/30 mb-4">{s.step}</div>
              <h3 className="font-display text-xl font-bold text-navy-900 mb-3">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
              <Link href={s.href} className="inline-flex items-center gap-1 text-sm font-semibold text-navy-900 hover:text-gold transition-colors">
                {s.cta} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-navy-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make the Move?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Book a free 30-minute relocation consultation with one of our Philippines specialists.
          </p>
          <Link href="/concierge" className="inline-flex items-center gap-2 bg-gold text-navy-900 font-bold px-10 py-4 rounded-lg hover:bg-gold-light transition-colors text-base">
            Book a Free Relocation Consult
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
