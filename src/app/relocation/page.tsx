'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle, Circle } from 'lucide-react';

const CHECKLIST = [
  {
    category: 'Before Arrival',
    items: [
      'Research visa options for your nationality',
      'Create a monthly budget for Philippines living',
      'Research neighborhoods in your target city',
      'Get international health insurance',
      'Notify your home country banks of international use',
    ],
  },
  {
    category: 'Visa & Documents',
    items: [
      'Choose the right visa type (tourist, SRRV, 13a, etc.)',
      'Prepare required documents (apostille, NBI, photos)',
      'Apply for visa through Philippine consulate or on arrival',
      'Register for ACR I-Card if staying over 59 days',
      'Apostille key documents (birth cert, marriage cert, etc.)',
    ],
  },
  {
    category: 'Housing',
    items: [
      'Define your must-have requirements (fiber, furnished, etc.)',
      'Contact verified brokers through MyBahay Expat',
      'View at least 3 properties before deciding',
      'Have lease contract reviewed by a lawyer',
      'Pay security deposit and advance rent',
    ],
  },
  {
    category: 'Banking',
    items: [
      'Research Philippine banks (BDO, BPI, UnionBank)',
      'Open a Philippine bank account (requires ACR I-Card)',
      'Set up international wire transfer or Wise account',
      'Get a local ATM/debit card',
    ],
  },
  {
    category: 'SIM & Internet',
    items: [
      'Register SIM card (required by law in PH)',
      'Choose internet service provider (PLDT, Globe, Converge)',
      'Set up fiber or LTE broadband at your condo',
      'Test VPN options for streaming services',
    ],
  },
  {
    category: 'Healthcare',
    items: [
      'Confirm your international health insurance is valid in PH',
      'Register at the nearest international hospital',
      'Find an English-speaking primary care doctor',
      'Locate the nearest 24-hour emergency room',
    ],
  },
  {
    category: 'Transportation',
    items: [
      'Decide between car, motorcycle, or ride-hailing only',
      'Obtain International Driving Permit if needed',
      'Download Grab app (primary ride-hailing in PH)',
      'Learn local jeepney and bus routes if applicable',
    ],
  },
  {
    category: 'Utilities',
    items: [
      'Set up Meralco electricity account',
      'Set up water service (Manila Water or Maynilad)',
      'Arrange LPG or gas delivery if needed',
    ],
  },
  {
    category: 'Household Setup',
    items: [
      'Source furniture if condo is unfurnished',
      'Hire a regular house cleaner',
      'Set up home security (lock upgrade, CCTV if needed)',
      'Buy essential appliances and kitchen items',
    ],
  },
  {
    category: 'Ongoing Services',
    items: [
      'File annual tax returns (if earning in PH)',
      'Renew visa and ACR I-Card before expiry',
      'Connect with local expat Facebook groups and meetups',
      'Keep emergency contacts list (embassy, hospital, lawyer)',
    ],
  },
];

const STORAGE_KEY = 'mybahay_relocation_checklist';

export default function RelocationPage() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(new Set(JSON.parse(saved)));
    } catch {}
    setLoaded(true);
  }, []);

  const toggle = (key: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch {}
      return next;
    });
  };

  const total = CHECKLIST.reduce((s, c) => s + c.items.length, 0);
  const done = checked.size;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <span className="gold-line" />
        <h1 className="font-display text-4xl font-bold text-navy-900 mb-2">Philippines Relocation Checklist</h1>
        <p className="text-gray-500 text-lg">Everything you need to do before and after moving. Your progress is saved locally.</p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold text-navy-900">{done} of {total} tasks complete</span>
          <span className="text-2xl font-bold text-gold">{pct}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-gold rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>
        {pct === 100 && (
          <p className="text-sm text-emerald-600 mt-3 font-medium">Checklist complete! You are ready to move.</p>
        )}
      </div>

      {/* Checklist */}
      {loaded && (
        <div className="space-y-8">
          {CHECKLIST.map((section) => (
            <div key={section.category} className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-display text-xl font-bold text-navy-900 mb-4">{section.category}</h2>
              <div className="space-y-3">
                {section.items.map((item) => {
                  const key = `${section.category}::${item}`;
                  const isDone = checked.has(key);
                  return (
                    <button
                      key={key}
                      onClick={() => toggle(key)}
                      className="flex items-center gap-3 w-full text-left group"
                    >
                      {isDone
                        ? <CheckCircle size={18} className="text-emerald-500 flex-shrink-0" />
                        : <Circle size={18} className="text-gray-300 group-hover:text-gold flex-shrink-0 transition-colors" />
                      }
                      <span className={`text-sm leading-relaxed ${isDone ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="mt-10 bg-navy-900 rounded-xl p-8 text-white text-center">
        <h2 className="font-display text-2xl font-bold mb-3">Want help with this checklist?</h2>
        <p className="text-gray-300 mb-6">Our concierge team can handle visa paperwork, property search, bank setup, and more — so you can focus on the exciting parts.</p>
        <Link href="/concierge" className="inline-flex items-center gap-2 bg-gold text-navy-900 font-bold px-8 py-3 rounded-lg hover:bg-gold-light transition-colors">
          Book Concierge Help
        </Link>
      </div>
    </div>
  );
}
