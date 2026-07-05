'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { submitConciergeLead } from '@/lib/api/concierge';
import { MOCK_CITIES } from '@/lib/api/cities';
import { CheckCircle } from 'lucide-react';

const PLANS = [
  {
    id: 'free',
    name: 'Free Explorer',
    price: '$0',
    features: ['City guides & scores', 'Basic relocation checklist', 'Property search', 'Guide articles'],
    highlight: false,
  },
  {
    id: 'assist',
    name: 'Relocation Assist',
    price: '$49/mo',
    features: ['Verified listing access', '1 consult call/month', 'WhatsApp support', 'Visa type guidance'],
    highlight: false,
  },
  {
    id: 'premium',
    name: 'Premium Concierge',
    price: '$149/mo',
    features: ['Dedicated advisor', 'Unlimited consult calls', 'Airport welcome service', 'Visa & ACR I-Card help', 'Lease review', 'Utility setup'],
    highlight: true,
  },
  {
    id: 'investor',
    name: 'Investor Plan',
    price: '$299/mo',
    features: ['ROI analysis & reports', 'Broker matching', 'Property management setup', 'Multi-unit support', 'Tax & legal referrals'],
    highlight: false,
  },
];

function ConciergeForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    name: '', email: '', whatsapp: '', nationality: '',
    targetCity: '', budget: '', timeline: '', plan: '', notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  useEffect(() => {
    const plan = searchParams.get('plan');
    if (plan) setForm((f) => ({ ...f, plan }));
  }, [searchParams]);

  const validate = () => {
    const errs: Partial<typeof form> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    setSubmitError(false);
    const result = await submitConciergeLead(form);
    setSubmitting(false);
    if (result.success) setSuccess(true);
    else setSubmitError(true);
  };

  if (success) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
        <CheckCircle size={48} className="text-emerald-500 mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-navy-900 mb-2">Request Received!</h2>
        <p className="text-gray-500 max-w-md mx-auto">Our concierge team will reach out within 24 hours. Check your email for a confirmation.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-8 space-y-5">
      <h2 className="font-display text-2xl font-bold text-navy-900 mb-2">Request Concierge Support</h2>
      <p className="text-gray-500 text-sm mb-6">Fill out this form and we will match you with the right advisor.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input
            type="text" value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="John Smith"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
          <input
            type="email" value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="john@email.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
          <input
            type="text" value={form.whatsapp}
            onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="+1 555 123 4567"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
          <input
            type="text" value={form.nationality}
            onChange={(e) => setForm((f) => ({ ...f, nationality: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            placeholder="American, Australian, etc."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Target City</label>
          <select
            value={form.targetCity}
            onChange={(e) => setForm((f) => ({ ...f, targetCity: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="">Not sure yet</option>
            {MOCK_CITIES.map((c) => <option key={c.id} value={c.city}>{c.city}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Budget</label>
          <select
            value={form.budget}
            onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="">Select budget</option>
            <option value="under-1000">Under $1,000/mo</option>
            <option value="1000-2000">$1,000–$2,000/mo</option>
            <option value="2000-3500">$2,000–$3,500/mo</option>
            <option value="over-3500">Over $3,500/mo</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Move Timeline</label>
          <select
            value={form.timeline}
            onChange={(e) => setForm((f) => ({ ...f, timeline: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="">Select timeline</option>
            <option value="1-month">Within 1 month</option>
            <option value="3-months">Within 3 months</option>
            <option value="6-months">Within 6 months</option>
            <option value="researching">Just researching</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Concierge Plan Interest</label>
          <select
            value={form.plan}
            onChange={(e) => setForm((f) => ({ ...f, plan: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="">Select plan</option>
            {PLANS.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.price})</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <textarea
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          rows={4}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          placeholder="Tell us about your situation — family size, visa concerns, property requirements, etc."
        />
      </div>

      {submitError && (
        <p className="text-red-500 text-sm text-center">
          We couldn&apos;t submit your request right now. Please try again in a moment, or email us directly at concierge@mybahay.ph.
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-navy-900 text-white font-bold py-4 rounded-lg hover:bg-navy-800 transition-colors disabled:opacity-60"
      >
        {submitting ? 'Submitting...' : 'Submit Request'}
      </button>
    </form>
  );
}

export default function ConciergePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <span className="gold-line mx-auto" />
        <h1 className="font-display text-4xl font-bold text-navy-900 mb-3">Concierge Plans</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">From free guides to full-service relocation. Choose the level of support that fits your move.</p>
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        {PLANS.map((plan) => (
          <div key={plan.id} className={`rounded-xl border p-6 ${plan.highlight ? 'bg-navy-900 border-navy-900 text-white' : 'bg-white border-gray-100'}`}>
            {plan.highlight && <div className="text-xs font-bold text-gold uppercase tracking-wider mb-2">Most Popular</div>}
            <h3 className={`font-display text-xl font-bold mb-1 ${plan.highlight ? 'text-white' : 'text-navy-900'}`}>{plan.name}</h3>
            <div className={`text-2xl font-bold mb-4 ${plan.highlight ? 'text-gold' : 'text-navy-900'}`}>{plan.price}</div>
            <ul className="space-y-2">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-start gap-2 text-sm ${plan.highlight ? 'text-gray-300' : 'text-gray-600'}`}>
                  <CheckCircle size={14} className={plan.highlight ? 'text-gold mt-0.5 flex-shrink-0' : 'text-emerald-500 mt-0.5 flex-shrink-0'} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto">
        <Suspense fallback={<div className="h-96 bg-white rounded-xl animate-pulse" />}>
          <ConciergeForm />
        </Suspense>
      </div>
    </div>
  );
}
