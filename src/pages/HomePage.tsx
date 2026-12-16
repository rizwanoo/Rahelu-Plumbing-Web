import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PageRoute,
  PRODUCT_CATEGORIES,
  SERVICE_DIVISIONS,
  VERIFIED_BRANDS,
} from '../data/raheluData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string, queryParams?: Record<string, string>) => void;
}

type JourneyKey = 'homeowners' | 'builders' | 'supply';

const JOURNEY_TABS: Record<
  JourneyKey,
  {
    label: string;
    kicker: string;
    headline: string;
    body: string;
    bullets: string[];
    ctaLabel: string;
    route: PageRoute;
    params?: Record<string, string>;
    image: string;
    imageAlt: string;
  }
> = {
  homeowners: {
    label: 'Homeowners & Renovations',
    kicker: 'Residential Plumbing & Heating',
    headline: 'Upgrading your home, kitchen, or mechanical room?',
    body: 'From high-efficiency water heaters, furnaces, and hydronic boilers to complete kitchen and bathroom fixture upgrades, our vetted team gets the job done right the first time.',
    bullets: [
      'Tankless & conventional water heater replacements',
      'Furnace, boiler & air conditioning installation and service',
      'Bathroom & kitchen renovation rough-in and finishing',
    ],
    ctaLabel: 'START YOUR HOME PROJECT',
    route: '/contact',
    params: { service: 'Renovation' },
    image: BUSINESS_INFO.assets.bathtubInterior,
    imageAlt: 'Freestanding luxury bathtub and chrome fixture installed in modern home',
  },
  builders: {
    label: 'Builders & Commercial',
    kicker: 'New Construction · Townhouses · Industrial',
    headline: 'Building something new? We are equipped to deliver.',
    body: 'With decades of Surrey and Lower Mainland field experience since 1996, we coordinate multi-unit townhouses, custom residences, commercial builds, fire sprinklers, and gas piping.',
    bullets: [
      'Full rough-in, underground & finish plumbing packages',
      'Domestic & commercial natural gas and propane piping',
      'Residential & commercial fire sprinkler system installations',
    ],
    ctaLabel: 'REQUEST A PROJECT QUOTE',
    route: '/contact',
    params: { service: 'New Construction' },
    image: BUSINESS_INFO.assets.constructionSite,
    imageAlt: 'New construction PEX and ABS plumbing rough-in framing',
  },
  supply: {
    label: 'Wholesale & Retail Supply',
    kicker: 'Surrey Showroom & Trade Counter',
    headline: 'Fixtures, sinks, faucets, and ABS / PEX fittings in one stop.',
    body: 'Source faucets, kitchen sinks, toilets, washroom basins, shower kits, food waste disposals, range hoods, and contractor fittings — supply-only or paired with installation.',
    bullets: [
      'Supply-only counter pricing or turnkey installation',
      'Complete contractor stock of ABS DWV & brass PEX fittings',
      'Authorized showroom lines including Kohler, Hansgrohe, Riobel & TOTO',
    ],
    ctaLabel: 'EXPLORE SUPPLY SHOWROOM',
    route: '/products',
    image: '/assets/images/rahelu-plumbing/products/sinks/3219a-installed-clean.jpg',
    imageAlt: 'Installed matte black kitchen sink with Rahelu service van visible outside',
  },
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCapIndex, setActiveCapIndex] = useState(0);
  const [activeJourney, setActiveJourney] = useState<JourneyKey>('homeowners');

  const capabilities = [
    ...SERVICE_DIVISIONS.map((s) => ({
      index: s.index,
      name: s.name,
      headline: s.headline,
      summary: s.summary,
      scopes: s.scopes,
      sectors: s.sectors.join(' · '),
      image: s.image,
      imageAlt: s.imageAlt,
      ctaLabel: s.ctaLabel,
      route: '/services' as PageRoute,
      hash: s.id,
    })),
    {
      index: '06',
      name: 'Wholesale & Retail Supply',
      headline: 'Quality Products. Better Value. One Destination.',
      summary:
        'Our Surrey showroom supplies kitchen sinks, faucets, toilets, basins, shower kits, food waste disposals, range hoods, and contractor-grade ABS & PEX fittings — with or without installation.',
      scopes: [
        'Bath & Showers, Kitchen Sinks & Faucets',
        'Toilets, Washroom Basins & Range Hoods',
        'Brass PEX & ABS DWV Contractor Fittings',
        'Supply-only counter pickup or full installation',
      ],
      sectors: 'Wholesale · Retail · Trade Counter',
      image: BUSINESS_INFO.assets.showroomHero,
      imageAlt: 'Rahelu Plumbing & Heating luxury bath and kitchen fixture showroom',
      ctaLabel: 'Explore Product Catalogue',
      route: '/products' as PageRoute,
      hash: undefined,
    },
  ];

  const activeCap = capabilities[activeCapIndex];
  const journey = JOURNEY_TABS[activeJourney];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-band').forEach((sec) => {
        gsap.from(sec, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const go = (e: React.MouseEvent, route: PageRoute, hash?: string, params?: Record<string, string>) => {
    e.preventDefault();
    onNavigate(route, hash, params);
  };

  return (
    <div ref={rootRef} className="bg-white text-[#1E293B]">
      {/* 1. BRIGHT CINEMATIC HERO — MINIMAL TINT SO AUTHENTIC TRUCK & SKY POP */}
      <section className="relative min-h-[90vh] flex items-end pt-28 pb-14 lg:pb-20 overflow-hidden bg-[#0B2239]">
        <div className="absolute inset-0">
          <ResilientImage
            src={BUSINESS_INFO.assets.fleetTruckHero}
            alt="Rahelu Plumbing & Heating Ltd. branded electric commercial service truck in Surrey, BC"
            className="w-full h-full object-cover object-center lg:object-[64%_center]"
          />
          {/* Feather-light bottom-left legibility scrim ONLY — keeps sky & truck bright and natural */}
          <div
            className="absolute inset-0 bg-gradient-to-tr from-[#0B2239]/82 via-[#0B2239]/25 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B2239]/80 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <div className="max-w-3xl [text-shadow:0_2px_16px_rgba(11,34,57,0.55)]">
            <p className="hero-stagger text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#47C9DC] mb-4">
              Surrey &amp; Lower Mainland · Established {BUSINESS_INFO.foundedYear} · Residential · Commercial · Industrial
            </p>

            <h1 className="hero-stagger font-display font-black text-white text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.95] tracking-[-0.025em] mb-6">
              BUILT ON EXPERIENCE.
              <br />
              DRIVEN BY <span className="text-[#47C9DC]">QUALITY.</span>
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl mb-9 font-medium">
              Since 1996, Rahelu Plumbing &amp; Heating has served residential, commercial, and industrial customers across the Lower Mainland with plumbing, heating, gas, sprinkler, ventilation, and wholesale &amp; retail plumbing supplies.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 [text-shadow:none]">
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#0B2239] font-display font-black text-base tracking-wide transition-all duration-200 shadow-[0_14px_34px_rgba(35,184,202,0.4)] group"
              >
                <span>GET A FREE ESTIMATE</span>
                <ArrowRight
                  className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/services"
                onClick={(e) => go(e, '/services')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#0B2239]/75 hover:bg-[#0B2239] text-white border border-white/40 backdrop-blur-sm font-display font-extrabold text-base tracking-wide transition-all duration-200 group"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight
                  className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL FACT BAR */}
      <section className="bg-[#0B2239] text-white border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            <div className="py-6 sm:pr-6">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#47C9DC] mb-1">
                Established
              </p>
              <p className="font-display font-black text-2xl text-white tabular-nums">
                Since 1996
              </p>
              <p className="text-xs text-[#B6C2CC] mt-1">Founded by Malkit &amp; Mukesh Rahelu</p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#47C9DC] mb-1">
                Operations
              </p>
              <p className="font-display font-black text-2xl text-white">
                Licensed · Insured · Bonded
              </p>
              <p className="text-xs text-[#B6C2CC] mt-1">Better Business Bureau A+ Rated</p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#47C9DC] mb-1">
                Surrey Showroom
              </p>
              <p className="font-display font-black text-2xl text-white">
                Wholesale &amp; Retail
              </p>
              <p className="text-xs text-[#B6C2CC] mt-1">Unit #111 - 8299 129 Street, Surrey</p>
            </div>
            <div className="py-6 sm:pl-6">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#47C9DC] mb-1">
                Office Dispatch
              </p>
              <a
                href={BUSINESS_INFO.mainPhoneHref}
                className="font-display font-black text-2xl text-[#47C9DC] hover:text-white tabular-nums transition-colors block"
              >
                604-597-0004
              </a>
              <p className="text-xs text-[#B6C2CC] mt-1">Mon – Sat: 8:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE ARCHITECTURAL CAPABILITY MATRIX (NO REPETITIVE BOX CARDS) */}
      <section className="reveal-band py-20 lg:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1765B3] mb-3">
                Six Integrated Mechanical &amp; Supply Divisions
              </p>
              <h2 className="font-display font-black text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.02] text-[#0B2239]">
                Everything connected.{' '}
                <span className="text-[#1765B3]">One proven partner.</span>
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => go(e, '/services')}
              className="inline-flex items-center gap-2 text-sm font-display font-extrabold text-[#1765B3] hover:text-[#0B2239] whitespace-nowrap shrink-0 group"
            >
              <span>EXPLORE FULL SERVICES PAGE</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Selector Column: Sharp Architectural Index List */}
            <div className="lg:col-span-5 divide-y divide-[#B6C2CC]/50 border-y border-[#B6C2CC]/50 flex flex-col justify-between">
              {capabilities.map((cap, idx) => {
                const isActive = idx === activeCapIndex;
                return (
                  <button
                    key={cap.index}
                    type="button"
                    onClick={() => setActiveCapIndex(idx)}
                    onMouseEnter={() => setActiveCapIndex(idx)}
                    className={`w-full text-left py-5 px-4 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#EAF4F9] text-[#0B2239]'
                        : 'bg-transparent text-[#334653] hover:bg-[#FAF9F5] hover:text-[#0B2239]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          isActive ? 'text-[#1765B3]' : 'text-[#334653]/60'
                        }`}
                      >
                        {cap.index}
                      </span>
                      <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
                        {cap.name}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isActive ? 'text-[#1765B3] translate-x-1' : 'text-[#B6C2CC]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Spotlight Viewport */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 bg-[#0B2239] text-white rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(11,34,57,0.14)]">
              <div className="md:col-span-6 relative min-h-[280px] md:min-h-full bg-[#113453]">
                <ResilientImage
                  src={activeCap.image}
                  alt={activeCap.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-6 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-[#47C9DC] tracking-wider uppercase mb-3">
                    {activeCap.index} · {activeCap.sectors}
                  </p>
                  <h3 className="font-display font-black text-2xl sm:text-3xl leading-[1.06] text-white mb-4">
                    {activeCap.headline}
                  </h3>
                  <p className="text-sm text-[#EAF4F9]/90 leading-relaxed mb-6">
                    {activeCap.summary}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {activeCap.scopes.slice(0, 4).map((sc) => (
                      <li key={sc} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                        <Check className="w-4 h-4 text-[#23B8CA] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{sc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={activeCap.hash ? `${activeCap.route}#${activeCap.hash}` : activeCap.route}
                  onClick={(e) => go(e, activeCap.route, activeCap.hash)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#0B2239] font-display font-black text-sm tracking-wide transition-colors group"
                >
                  <span>{activeCap.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BOLD ROYAL BLUE & AQUA SECTOR JOURNEY SWITCHER */}
      <section className="reveal-band py-20 lg:py-28 bg-[#EAF4F9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1765B3] mb-3">
                Built Around Your Project
              </p>
              <h2 className="font-display font-black text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] text-[#0B2239]">
                Select your pathway.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-[#B6C2CC]/50">
              {(Object.keys(JOURNEY_TABS) as JourneyKey[]).map((key) => {
                const active = activeJourney === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveJourney(key)}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1765B3] text-white'
                        : 'text-[#113453] hover:bg-[#EAF4F9]'
                    }`}
                  >
                    {JOURNEY_TABS[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white rounded-2xl overflow-hidden border border-[#B6C2CC]/45">
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1765B3] mb-3">
                {journey.kicker}
              </p>
              <h3 className="font-display font-black text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.06] text-[#0B2239] mb-4">
                {journey.headline}
              </h3>
              <p className="text-base text-[#334653] leading-relaxed mb-6">{journey.body}</p>
              <ul className="space-y-3 mb-8">
                {journey.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm sm:text-base text-[#0B2239] font-medium">
                    <Check className="w-5 h-5 text-[#23B8CA] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={journey.route}
                  onClick={(e) => go(e, journey.route, undefined, journey.params)}
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-lg bg-[#1765B3] hover:bg-[#0B2239] text-white font-display font-extrabold text-sm tracking-wide transition-colors group"
                >
                  <span>{journey.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href="/about"
                  onClick={(e) => go(e, '/about')}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-lg border border-[#B6C2CC] hover:border-[#1765B3] text-[#0B2239] font-display font-bold text-sm transition-colors"
                >
                  <span>About Our 1996 Heritage →</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[460px] bg-[#113453]">
              <ResilientImage
                src={journey.image}
                alt={journey.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHOLESALE & RETAIL SHOWROOM SPLIT + CATEGORY LINKS */}
      <section className="reveal-band py-20 lg:py-28 bg-[#0B2239] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#47C9DC] mb-3">
              Wholesale &amp; Retail Supply Showroom
            </p>
            <h2 className="font-display font-black text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.03] text-white mb-5">
              Quality plumbing products. Direct from our Surrey counter.
            </h2>
            <p className="text-base text-[#B6C2CC] leading-relaxed mb-8">
              Explore kitchen sinks, faucets, toilets, washroom basins, custom shower kits, food waste disposals, range hoods, and contractor ABS &amp; PEX fittings — quoted supply-only or installed by our team.
            </p>

            <div className="flex flex-wrap gap-2.5 mb-9">
              {PRODUCT_CATEGORIES.filter((c) => c !== 'All Products').map((cat) => (
                <a
                  key={cat}
                  href={`/products?category=${encodeURIComponent(cat)}`}
                  onClick={(e) => go(e, '/products', undefined, { category: cat })}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-[#23B8CA] text-white hover:text-[#0B2239] text-xs font-bold transition-colors"
                >
                  {cat}
                </a>
              ))}
            </div>

            <a
              href="/products"
              onClick={(e) => go(e, '/products')}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#0B2239] font-display font-black text-sm tracking-wide transition-colors group"
            >
              <span>SHOP QUALITY PLUMBING PRODUCTS</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#113453]">
            <ResilientImage
              src={BUSINESS_INFO.assets.showroomHero}
              alt="Rahelu Plumbing & Heating luxury fixtures and showroom displays"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. VERIFIED SUPPLIER BRANDS WALL */}
      <section className="reveal-band py-16 lg:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#1765B3] mb-2">
                Manufacturer Partners
              </p>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0B2239]">
                Trusted brands carried at Rahelu.
              </h2>
            </div>
            <a
              href="/about"
              onClick={(e) => go(e, '/about')}
              className="text-sm font-bold text-[#1765B3] hover:text-[#0B2239] transition-colors"
            >
              Meet Our Leadership Team →
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-l border-[#B6C2CC]/40">
            {VERIFIED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="border-r border-b border-[#B6C2CC]/40 p-6 flex items-center justify-center min-h-[104px] bg-[#FAF9F5]/60 hover:bg-white transition-colors"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-10 w-auto object-contain grayscale contrast-125 opacity-85 hover:grayscale-0 hover:opacity-100 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOLD CONVERSION CTA */}
      <section className="reveal-band py-20 bg-[#1765B3] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#EAF4F9]/90 mb-3">
              Surrey · Delta · Langley · Lower Mainland
            </p>
            <h2 className="font-display font-black text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.0] text-white mb-4">
              READY TO START YOUR NEXT PROJECT?
            </h2>
            <p className="text-base sm:text-lg text-[#EAF4F9]/90">
              Talk directly with our Surrey plumbing, heating, and supply desk for fast project estimates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#0B2239] hover:bg-[#113453] text-white font-display font-black text-base tracking-wide transition-colors shadow-lg group"
            >
              <span>GET A FREE ESTIMATE</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS_INFO.mainPhoneHref}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-white text-[#0B2239] hover:bg-[#EAF4F9] font-display font-extrabold text-base tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1765B3]" aria-hidden="true" />
              <span>{BUSINESS_INFO.mainPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
