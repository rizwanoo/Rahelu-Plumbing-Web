import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageRoute, TEAM_MEMBERS, VERIFIED_BRANDS } from '../data/raheluData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string, queryParams?: Record<string, string>) => void;
}

const HERITAGE_MILESTONES = [
  {
    year: '1996',
    title: 'Founded in Surrey, British Columbia',
    detail:
      'Brothers Malkit Rahelu and Mukesh Rahelu established Rahelu Plumbing & Heating Ltd. with a commitment to reliable craftsmanship and honest pricing.',
  },
  {
    year: 'Expansion',
    title: 'Residential, Commercial & Industrial Reach',
    detail:
      'Grew beyond service calls into custom new construction, multi-unit townhouse developments, renovations, commercial tenant builds, hydronic heating, gas fitting, and fire sprinklers.',
  },
  {
    year: 'Showroom',
    title: 'Wholesale & Retail Plumbing Supply Counter',
    detail:
      'Expanded our Surrey facility at Unit #111 - 8299 129 Street to supply faucets, sinks, toilets, washroom basins, shower kits, and ABS & PEX fittings directly to homeowners and contractors.',
  },
  {
    year: 'Today',
    title: 'Modern Fleet & Family Leadership',
    detail:
      'Operating commercial service trucks including electric fleet additions across Surrey and the Lower Mainland, led directly by Malkit, Mukesh, Sunny Rahelu, and Sharmila Nandani.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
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
      {/* DEDICATED ABOUT HERO — LIGHT TARGETED SCRIM */}
      <section className="relative min-h-[62vh] flex items-end pt-32 pb-16 bg-[#0B2239] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={BUSINESS_INFO.assets.aboutPicture}
            alt="Precision cast-iron pipe elbows and plumbing fittings"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-tr from-[#0B2239]/88 via-[#0B2239]/48 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 w-full [text-shadow:0_2px_14px_rgba(11,34,57,0.55)]">
          <p className="about-hero-item text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#47C9DC] mb-4">
            About Rahelu Plumbing &amp; Heating Ltd. · Surrey, BC
          </p>
          <h1 className="about-hero-item font-display font-black text-white text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em] max-w-4xl mb-6">
            ESTABLISHED IN 1996.
            <br />
            BUILT BY <span className="text-[#47C9DC]">FAMILY.</span>
          </h1>
          <p className="about-hero-item text-base sm:text-lg text-white/95 max-w-2xl leading-relaxed">
            Founded by brothers Malkit and Mukesh Rahelu, we deliver full-scope plumbing, heating, gas fitting, fire sprinkler, and ventilation services alongside a Surrey wholesale and retail plumbing supply showroom.
          </p>
        </div>
      </section>

      {/* FOUNDING STORY SPLIT */}
      <section className="about-reveal py-20 lg:py-28 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1765B3] mb-3">
              Our Company Story
            </p>
            <h2 className="font-display font-black text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] text-[#0B2239] mb-6">
              From service calls to full mechanical builds &amp; supply.
            </h2>
            <p className="text-base text-[#1E293B] leading-relaxed mb-5">
              Rahelu Plumbing &amp; Heating was founded in 1996 by brothers <strong>Malkit</strong> and <strong>Mukesh Rahelu</strong>. We handle plumbing, heating, sprinkler, ventilation, and gas-fitting work across residential, commercial, industrial, new construction, renovations, and townhouses.
            </p>
            <p className="text-base text-[#1E293B] leading-relaxed mb-8">
              Beyond installation and mechanical service, Rahelu operates as a dedicated wholesale and retail supplier for plumbing products — stocking faucets, kitchen sinks, toilets, washroom basins, shower bases, showerheads, ABS fittings, PEX fittings, food waste disposals, and range hoods.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#B6C2CC]/50 mb-8">
              {[
                'Licensed, insured & bonded operations',
                'Staff personally vetted by Malkit & Mukesh Rahelu',
                'Better Business Bureau (BBB) A+ accredited',
                'Supply-only or turnkey supply + installation',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B2239]">
                  <CheckCircle2 className="w-5 h-5 text-[#23B8CA] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-lg bg-[#1765B3] hover:bg-[#0B2239] text-white font-display font-extrabold text-sm tracking-wide transition-colors group"
              >
                <span>BOOK A SERVICE CALL</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <img
                src={BUSINESS_INFO.assets.bbbSeal}
                alt="Better Business Bureau A+ Accredited Business"
                className="h-12 w-auto object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 min-h-[420px]">
            <div className="col-span-7 rounded-2xl overflow-hidden bg-[#0B2239]">
              <ResilientImage
                src={BUSINESS_INFO.assets.fleetTruckHero}
                alt="Rahelu Plumbing & Heating Ltd. electric commercial fleet truck"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 rounded-2xl overflow-hidden bg-[#EAF4F9]">
                <ResilientImage
                  src={BUSINESS_INFO.assets.constructionSite}
                  alt="Residential new construction PEX and ABS plumbing rough-in"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-[#1765B3] text-white p-6">
                <p className="font-display font-black text-3xl text-[#47C9DC] tabular-nums">1996</p>
                <p className="text-xs uppercase tracking-wider font-bold text-white/90 mt-1">
                  Established in Surrey, BC
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL HERITAGE RAIL (NO BOX CARDS) */}
      <section className="about-reveal py-20 lg:py-24 bg-[#EAF4F9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#1765B3] mb-3">
            Three Decades of Execution
          </p>
          <h2 className="font-display font-black text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.06] text-[#0B2239] mb-12">
            How Rahelu grew across the Lower Mainland.
          </h2>

          <div className="divide-y divide-[#B6C2CC]/60 border-y border-[#B6C2CC]/60">
            {HERITAGE_MILESTONES.map((m) => (
              <div
                key={m.year}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3">
                  <span className="font-display font-black text-3xl sm:text-4xl text-[#1765B3] tabular-nums">
                    {m.year}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display font-extrabold text-xl text-[#0B2239]">{m.title}</h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm sm:text-base text-[#334653] leading-relaxed">{m.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET OUR TEAM — ARCHITECTURAL EXECUTIVE ROWS (NO GENERIC CARDS OR FAKE PORTRAITS) */}
      <section className="about-reveal py-20 lg:py-28 bg-[#0B2239] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#47C9DC] mb-3">
                Meet Our Team
              </p>
              <h2 className="font-display font-black text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] text-white">
                Leadership dedicated to client satisfaction.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#B6C2CC] max-w-md">
              Direct phone access to every leader — whether you are scheduling a residential service call, tendering a townhouse project, or checking showroom stock.
            </p>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={member.name}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-white/[0.03] px-3 sm:px-5 transition-colors"
              >
                <div className="lg:col-span-4 flex items-center gap-5">
                  <div className="w-16 h-16 rounded-xl bg-[#1765B3] text-white flex items-center justify-center font-display font-black text-2xl shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#47C9DC]">0{idx + 1}</span>
                    <h3 className="font-display font-black text-2xl text-white">{member.name}</h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#47C9DC] mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-[#EAF4F9]/85 leading-relaxed">
                    {member.focus}
                  </p>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <a
                    href={member.phoneHref}
                    className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#0B2239] font-display font-black text-sm tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED BRAND PARTNERS */}
      <section className="about-reveal py-16 lg:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#1765B3] mb-2">
                Brands We Carry
              </p>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0B2239]">
                Leading North American &amp; European fixture partners.
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => go(e, '/products')}
              className="text-sm font-bold text-[#1765B3] hover:text-[#0B2239] transition-colors"
            >
              View Products &amp; Supply →
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-l border-[#B6C2CC]/40">
            {VERIFIED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="border-r border-b border-[#B6C2CC]/40 p-6 flex items-center justify-center min-h-[104px] bg-[#FAF9F5]/60"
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
    </div>
  );
};
