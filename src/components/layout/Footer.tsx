import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display text-xl font-bold">MyBahay</span>
              <span className="text-xs font-semibold bg-gold text-white px-2 py-0.5 rounded uppercase tracking-wide">Expat</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Move to the Philippines with confidence. Verified housing, trusted services, and expert concierge support.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/properties" className="hover:text-gold transition-colors">Verified Rentals</Link></li>
              <li><Link href="/cities" className="hover:text-gold transition-colors">City Guides</Link></li>
              <li><Link href="/services" className="hover:text-gold transition-colors">Trusted Services</Link></li>
              <li><Link href="/relocation" className="hover:text-gold transition-colors">Relocation Checklist</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/concierge" className="hover:text-gold transition-colors">Concierge Plans</Link></li>
              <li><Link href="/guides" className="hover:text-gold transition-colors">Expat Guides</Link></li>
              <li><a href="mailto:expat@mybahay.ph" className="hover:text-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-sm text-gray-500 text-center">
          © {new Date().getFullYear()} MyBahay Expat. Powered by MyBahay Core.
        </div>
      </div>
    </footer>
  );
}
