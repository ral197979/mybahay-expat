import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return ['srrv-retirement-visa', 'best-cities-expats', 'renting-philippines-guide', 'banking-philippines', 'sim-card-philippines', 'healthcare-philippines'].map((slug) => ({ slug }));
}

const GUIDES: Record<string, { title: string; description: string; category: string; content: string }> = {
  'srrv-retirement-visa': {
    title: 'How to Get a Retirement Visa (SRRV) in the Philippines',
    description: 'A complete step-by-step guide to obtaining the Special Resident Retiree\'s Visa — the most popular long-stay visa for foreign retirees.',
    category: 'Visas & Immigration',
    content: `
## What Is the SRRV?

The Special Resident Retiree's Visa (SRRV) is a long-stay visa issued by the Philippine Retirement Authority (PRA). It allows foreign nationals to live in the Philippines indefinitely, with multiple-entry privileges and no annual renewal required.

## Who Qualifies?

Any foreign national 35 years old or older can apply. There are several sub-types of SRRV, but the most common are:

- **SRRV Classic** — For those 50+ who want to include a time deposit (US$10,000–$20,000)
- **SRRV Smile** — For those who want to invest in a condominium or long-term lease
- **SRRV Human Touch** — For those with medical issues requiring Philippine-based care

## Required Documents

1. Completed PRA application form
2. Original passport (valid for at least 18 months)
3. Medical certificate from a licensed physician
4. Police clearance from your country of origin and from the Philippines (NBI)
5. Birth certificate (apostilled)
6. Marriage certificate if applicable (apostilled)
7. 12 passport-size photos
8. Proof of retirement income or pension (if applicable)

## Step-by-Step Process

**Step 1: Open a PRA-Accredited Bank Account**
You must open a time deposit account at a PRA-accredited bank (BDO, BPI, Metrobank, or others). The deposit amount varies by SRRV type: US$10,000 for those 50+ with pension, or US$20,000 for those under 50 or without pension.

**Step 2: Submit Your Application**
Submit your complete documents to the PRA head office in Manila (Busuanga Street, Pasay City) or through an accredited PRA representative. Processing typically takes 2–4 weeks.

**Step 3: Biometrics and ACR I-Card**
Once approved, you will be fingerprinted and issued an Alien Certificate of Registration Identity Card (ACR I-Card). This card is your primary ID in the Philippines.

**Step 4: Visa Stamped on Your Passport**
The SRRV will be stamped in your passport. You can then travel freely and re-enter the Philippines without needing a new visa.

## Costs

- PRA membership fee: US$1,400 (one-time)
- Annual fee: US$360 (covers you and one dependent)
- ACR I-Card: PHP 5,000 + fees
- Bank deposit: US$10,000–$20,000 (this is your money — you can access it after 30 days with PRA approval)

## Key Benefits

- No annual immigration renewal required
- Multiple-entry privilege — come and go as you please
- Bring in household goods duty-free upon first entry
- Convert your time deposit into a condominium or long-term lease
- Eligible for PhilHealth enrollment

## Important Notes

The SRRV process has changed several times in recent years. Always verify current requirements directly with the Philippine Retirement Authority (pra.gov.ph) or work with a licensed immigration lawyer. Requirements for specific nationalities (especially Chinese and some Middle Eastern nationals) may differ.
    `,
  },
  'best-cities-expats': {
    title: 'Best Cities for Expats in the Philippines (2025)',
    description: 'An honest comparison of BGC, Makati, Cebu, Dumaguete, Clark, and Davao.',
    category: 'City Guides',
    content: `
## How We Scored Philippine Cities

Our city scores are based on: safety (crime rates, walkability), internet reliability (average speeds, fiber availability), healthcare access (hospital proximity and quality), cost of living (rent, food, transport), and expat community size.

## BGC (Bonifacio Global City) — Score: 94/100

BGC is the gold standard for urban expat living in the Philippines. Safe, walkable, modern, and packed with international restaurants, world-class hospitals, and the highest concentration of foreign professionals in the country.

**Best for:** Digital nomads, corporate expats, young professionals
**Cost:** ~$1,800/mo for a comfortable lifestyle
**Downside:** Expensive by Philippine standards, traffic can be bad

## Makati — Score: 90/100

The financial heart of Manila. Makati has the best collection of hospitals, embassies, and international banks. Slightly older infrastructure than BGC but lower rents and unmatched professional services.

**Best for:** Business travelers, long-term renters, retirees with connections to Manila
**Cost:** ~$1,600/mo
**Downside:** Some flood-prone streets, older condos can have maintenance issues

## Cebu IT Park — Score: 88/100

The Visayas' tech hub. Excellent fiber internet, lower cost than Manila, great restaurant scene, and 2 hours from Apo Island and Camotes diving.

**Best for:** Digital nomads, remote workers, tech professionals
**Cost:** ~$1,100/mo
**Downside:** Typhoon risk, some infrastructure gaps outside IT Park

## Dumaguete — Score: 85/100

The most underrated retirement destination in Southeast Asia. Incredibly low cost of living, walkable city center, large Western expat community, and the friendliest people in the Philippines.

**Best for:** Retirees, long-term expats on a budget, divers
**Cost:** ~$750/mo
**Downside:** Internet can be slow in some areas, limited luxury options

## Clark (Angeles) — Score: 82/100

A former US air base turned freeport zone. Low prices, direct flights to Asian cities via Clark Airport, and one of the largest American expat communities in the country.

**Best for:** US veterans, retirees, golfers
**Cost:** ~$900/mo
**Downside:** Entertainment district nearby, hotter climate

## Davao — Score: 80/100

Mindanao's cleanest and safest city. Outside the typhoon belt, excellent fresh produce, and growing infrastructure. Slower-paced than Manila but increasingly cosmopolitan.

**Best for:** Families, nature lovers, adventurous expats
**Cost:** ~$850/mo
**Downside:** Far from Manila, limited direct international flights

## The Bottom Line

For most first-time expats, BGC or Makati offers the easiest transition with the most English-speaking services. For retirees on a budget, Dumaguete is hard to beat. For remote workers who want beach access, Cebu IT Park is the sweet spot.
    `,
  },
  'renting-philippines-guide': {
    title: 'Complete Guide to Renting in the Philippines as a Foreigner',
    description: 'Lease terms, deposits, broker commissions, and red flags — before you sign.',
    category: 'Housing',
    content: `
## Can Foreigners Rent in the Philippines?

Yes. There is no restriction on foreigners renting property in the Philippines. You can rent condominiums, houses, apartments, and commercial spaces with no special permission required.

## Typical Lease Terms

Most Philippine leases are structured as follows:

- **Term:** 6 months to 1 year for residential units; 2–3 years for houses
- **Advance payment:** 1–2 months rent upfront
- **Security deposit:** 1–2 months rent (refundable at end of lease)
- **Total upfront cost:** Usually 3–4 months rent

## Finding a Property

The most common ways to find a rental in the Philippines:
1. Use a PRC-licensed real estate broker (free to you — the landlord pays)
2. Search Lamudi, Dot Property, or MyBahay for verified listings
3. Join local expat Facebook groups for recommendations

## Broker Commissions

In the Philippines, broker commissions are typically paid by the landlord, not the tenant. If anyone asks you to pay a broker's fee as a tenant, verify that this is disclosed in writing and agreed upon before signing.

## What to Check Before Signing

- **Title verification:** Ask for a copy of the Transfer Certificate of Title (TCT) — the landlord should own the unit outright
- **Association dues:** Ask what's included and what you pay separately
- **Utility setup:** Who pays for connection fees (Meralco, water)?
- **Internet:** Is fiber already installed, or do you need to set up new service?
- **Pet policy:** Many condominiums prohibit pets
- **Subletting:** Confirm you cannot sublease without landlord permission

## Red Flags

- Landlord refuses to show title or documents
- Pressure to pay in cash with no receipt
- Deposit held by broker instead of landlord
- No formal lease contract offered
- Price significantly below market rate

## Typical Monthly Costs in Major Cities

- Studio condo (BGC): ₱30,000–₱55,000
- 1BR condo (BGC): ₱45,000–₱80,000
- 2BR condo (BGC): ₱60,000–₱120,000
- Studio (Cebu IT Park): ₱18,000–₱35,000
- House (Dumaguete): ₱20,000–₱45,000

## Negotiating Your Lease

Philippine landlords are often open to negotiation, especially for longer leases (1+ year). You can typically negotiate:
- A 5–10% rent reduction for signing a 1-year lease
- Free months in exchange for paying multiple months upfront
- Included utilities or internet setup costs

Always get everything agreed in writing before signing.
    `,
  },
  'banking-philippines': {
    title: 'Philippine Banking for Expats',
    description: 'Opening an account, receiving international transfers, and mobile banking.',
    category: 'Finance',
    content: `
## Can Foreigners Open a Philippine Bank Account?

Yes, but requirements vary by bank and visa status. Most banks require:

- Valid passport
- Proof of address in the Philippines (utility bill or lease)
- ACR I-Card (for stays over 59 days) — this is the biggest requirement
- Initial deposit (varies: ₱0 to ₱25,000 depending on bank and account type)

## Best Banks for Expats

**BDO (Banco de Oro)** — Largest branch and ATM network in the Philippines. Excellent mobile app. Required minimum balance varies by account type.

**BPI (Bank of the Philippine Islands)** — Oldest bank, excellent online banking, commonly used by foreigners and businesses. Strong international wire transfer support.

**UnionBank** — Fully digital bank with excellent app and API integrations. Often the easiest for tech-savvy expats.

**Metrobank** — Good for larger deposits and wealth management.

## Receiving International Transfers

The most common methods:
- **SWIFT wire transfer** — Reliable but slow (2–5 days) and has fees ($20–$50 per transfer from most banks)
- **Wise (formerly TransferWise)** — Fast and cheap, especially for USD/AUD/GBP to PHP
- **Remitly** — Excellent for USD-to-PHP with competitive rates
- **Western Union / MoneyGram** — Available nationwide but higher fees

## Opening a Dollar Account

Most major Philippine banks offer USD-denominated accounts. This is useful if your income is in USD and you want to avoid constant currency conversion.

## Mobile Banking

Philippine banks have significantly improved their mobile apps. BPI and UnionBank are considered the best. All major banks now support:
- InstaPay (instant transfers between PH banks, ₱50 fee)
- PESONet (batch transfers, free, next-day settlement)
- Bills payment
- QR code payments (QRPh standard)

## What Expats Often Miss

- Philippine banks require you to physically visit a branch to open an account — online-only account opening for foreigners is not yet widely available
- If you are on a tourist visa, some banks may hesitate; having an ACR I-Card makes this much easier
- Keep your initial deposit receipt — some banks will close zero-balance accounts after 30–60 days
    `,
  },
  'sim-card-philippines': {
    title: 'Getting a SIM Card in the Philippines',
    description: 'SIM registration, Globe vs Smart comparison, eSIM, and internet options.',
    category: 'Connectivity',
    content: `
## SIM Registration Is Required by Law

As of 2023, all SIM cards in the Philippines must be registered with your real identity. This applies to tourists and residents. You will need:

- Valid government-issued ID (passport is fine)
- A Philippine address (hotel address is acceptable for tourists)

Registration can be done at any telco store or via the Globe/Smart apps.

## The Three Main Networks

**Globe Telecom** — Best coverage in BGC, Makati, and Metro Manila. Excellent LTE and 5G in urban areas. Popular with expats.

**Smart Communications (PLDT)** — Strong coverage in provincial areas and Mindanao. Often better than Globe outside of major cities.

**DITO Telecommunity** — Newer entrant, growing fast, often cheapest. Good for budget-conscious users willing to accept some coverage gaps.

## Prepaid vs Postpaid

Most expats start with prepaid and convert to postpaid if they plan to stay long-term.

- **Prepaid:** No contract, load credits manually, pay per promo. Good for short stays.
- **Postpaid:** Monthly billing, included data allocations. Requires ACR I-Card or proof of income.

## Best Data Promos (Globe, 2025)

- GoSURF 99 — 8GB data, ₱99, 7 days
- GoSURF 499 — 60GB data, ₱499, 30 days
- Go+ Plans (postpaid) — starts at ₱599/mo with unlimited data on selected apps

## eSIM Options

Airalo, Holafly, and Globe offer eSIM options for the Philippines. Airalo is the most popular and supports most modern iPhones and Android devices. Good for travelers who want data immediately on arrival.

## Home Internet (Fiber)

For reliable home internet, fiber broadband is the gold standard in the Philippines:

- **PLDT Fibr** — Widest coverage, plans from ₱1,299/mo for 35Mbps
- **Globe At Home** — Strong in Metro Manila and Cebu, plans from ₱1,299/mo
- **Converge ICT** — Best value for speed, available in most major cities, plans from ₱1,500/mo for 100Mbps

Installation takes 1–3 weeks in most areas. Factor this into your move-in timeline.
    `,
  },
  'healthcare-philippines': {
    title: 'Healthcare in the Philippines for Expats',
    description: 'International hospitals, health insurance, PhilHealth, and finding doctors.',
    category: 'Health',
    content: `
## Healthcare Quality in the Philippines

The Philippines has a two-tier healthcare system. Private hospitals in major cities (Manila, Cebu, Davao) offer genuinely world-class care — often with doctors trained in the US, UK, or Australia. Public hospitals are significantly lower quality and typically not recommended for expats.

## Top Hospitals for Expats

**Metro Manila:**
- St. Luke's Medical Center (BGC and Quezon City) — consistently ranked the best private hospital in the Philippines
- Makati Medical Center — excellent specialist care
- The Medical City (Pasig) — strong cardiac and oncology programs
- Asian Hospital and Medical Center (Muntinlupa) — JCI-accredited

**Cebu:**
- Chong Hua Hospital — best private hospital in the Visayas
- Cebu Doctors' University Hospital

**Davao:**
- Davao Doctors Hospital
- Southern Philippines Medical Center (public, but well-funded)

## Health Insurance Options

International health insurance is strongly recommended for expats. The most common options:

- **Cigna Global** — Popular with expats, strong Philippine coverage
- **AXA International** — Good network coverage, competitive pricing
- **April International** — Budget-friendly with solid coverage
- **IMG Global** — Good for short-term and long-term expats

Plans typically start at $1,200–$2,500/year for a healthy adult under 60.

## PhilHealth

PhilHealth is the government health insurance program. Foreign nationals with working visas or ACR I-Cards can enroll. Premium is about ₱400/month and covers a portion of hospitalization costs at participating facilities. It is worth enrolling as a supplement to your private insurance, not a replacement.

## Costs of Medical Care

Philippine private hospital costs are significantly lower than Western countries:

- General consultation: ₱800–₱2,500
- Emergency room visit: ₱2,000–₱8,000
- Blood tests panel: ₱1,500–₱4,000
- Specialist consultation: ₱1,500–₱3,500
- Day surgery: ₱30,000–₱150,000

## Finding an English-Speaking Doctor

All major private hospital doctors in the Philippines speak fluent English — this is not typically an issue. To find a primary care physician, ask your building administration, your expat community, or call your insurance company's concierge line for a recommendation.

## Pharmacies

Mercury Drug, Watsons, and Rose Pharmacy are the largest chains. Many prescription medications are available over the counter in the Philippines that require a prescription in Western countries. Bring a sufficient supply of any specialized medication from home until you establish care locally.
    `,
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = GUIDES[params.slug];
  if (!guide) return { title: 'Guide Not Found' };
  return {
    title: guide.title,
    description: guide.description,
  };
}

function renderContent(content: string) {
  const lines = content.trim().split('\n');
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) { elements.push(<br key={key++} />); continue; }
    if (trimmed.startsWith('## ')) {
      elements.push(<h2 key={key++} className="font-display text-2xl font-bold text-navy-900 mt-8 mb-4">{trimmed.slice(3)}</h2>);
    } else if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      elements.push(<p key={key++} className="font-semibold text-navy-900 mb-1">{trimmed.slice(2, -2)}</p>);
    } else if (trimmed.startsWith('- ')) {
      elements.push(<li key={key++} className="text-gray-700 ml-4 mb-1">{trimmed.slice(2)}</li>);
    } else {
      elements.push(<p key={key++} className="text-gray-700 leading-relaxed mb-3">{trimmed}</p>);
    }
  }
  return elements;
}

export default function GuideDetailPage({ params }: Props) {
  const guide = GUIDES[params.slug];
  if (!guide) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/guides" className="text-sm text-gray-500 hover:text-navy-900 transition-colors mb-6 block">← All Guides</Link>
      <div className="mb-6">
        <span className="text-xs font-semibold text-gold uppercase tracking-wide">{guide.category}</span>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mt-2 mb-4 leading-tight">{guide.title}</h1>
        <p className="text-lg text-gray-500 leading-relaxed">{guide.description}</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 p-8 mb-8">
        <div className="prose max-w-none">
          {renderContent(guide.content)}
        </div>
      </div>
      <div className="bg-navy-900 rounded-xl p-8 text-white text-center">
        <h2 className="font-display text-2xl font-bold mb-3">Need personalized help?</h2>
        <p className="text-gray-300 mb-5">Our concierge team can guide you through visas, housing, banking, and more — step by step.</p>
        <Link href="/concierge" className="inline-flex items-center gap-2 bg-gold text-navy-900 font-bold px-8 py-3 rounded-lg hover:bg-gold-light transition-colors">
          Book a Free Consultation <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
