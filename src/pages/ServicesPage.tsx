import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Clock, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageRoute, SERVICE_DIVISIONS } from '../data/raheluData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string, queryParams?: Record<string, string>) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.srv-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.srv-editorial-block').forEach((block) => {
        gsap.from(block, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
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
    <div ref={rootRef} className="bg-white text-[#293640]">
      {/* CINEMATIC SERVICES HERO */}
      <section className="relative min-h-[60vh] flex items-end pt-32 pb-16 bg-[#0B2239] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={BUSINESS_INFO.assets.servicesPic}
            alt="Heavy-duty plumbing pipe wrenches and copper piping assembly tools"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-tr from-[#0B2239]/86 via-[#0B2239]/42 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <p className="srv-hero-item text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#47C9DC] mb-4">
            Plumbing · Heating · Gas Fitting · Fire Sprinklers · Ventilation
          </p>
          <h1 className="srv-hero-item font-display font-black text-white text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.0] tracking-[-0.02em] max-w-4xl mb-6">
            ENGINEERED FOR RELIABILITY. BUILT FOR EVERY SCALE.
          </h1>
          <p className="srv-hero-item text-base sm:text-lg text-[#EAF4F9] max-w-2xl leading-relaxed mb-8">
            We provide residential, commercial, and industrial plumbing, heating, gas, sprinkler, and ventilation services — from single-home installations to multi-unit townhouse construction.
          </p>

          <div className="srv-hero-item flex flex-wrap items-center gap-4">
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#113453] font-display font-extrabold text-sm sm:text-base tracking-wide transition-colors group"
            >
              <span>BOOK A SERVICE CALL</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS_INFO.mainPhoneHref}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-display font-bold text-sm sm:text-base tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4 text-[#47C9DC]" aria-hidden="true" />
              <span>{BUSINESS_INFO.mainPhone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* STICKY SECTION JUMP STRIP */}
      <nav
        aria-label="Service divisions"
        className="bg-[#EAF4F9] border-b border-[#B6C2CC]/50 overflow-x-auto"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-4 flex items-center gap-6 text-sm font-bold whitespace-nowrap">
          {SERVICE_DIVISIONS.map((srv) => (
            <a
              key={srv.id}
              href={`#${srv.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(srv.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#15334B] hover:text-[#1765B3] transition-colors flex items-center gap-2"
            >
              <span className="font-mono text-xs text-[#1765B3]">{srv.index}.</span>
              <span>{srv.name}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* FIVE EDITORIAL SPLIT SERVICE SECTIONS */}
      <div className="divide-y divide-[#B6C2CC]/40">
        {SERVICE_DIVISIONS.map((srv, idx) => {
          const imageFirst = idx % 2 === 1;
          const surfaceBg = idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF9F5]';
          const mappedServiceParam =
            srv.id === 'gas'
              ? 'Gas'
              : srv.id === 'sprinkler'
                ? 'Sprinkler'
                : srv.id === 'ventilation'
                  ? 'Ventilation'
                  : srv.id === 'heating'
                    ? 'Heating'
                    : 'Plumbing';

          return (
            <section
              key={srv.id}
              id={srv.id}
              className={`srv-editorial-block py-20 lg:py-28 scroll-mt-24 ${surfaceBg}`}
            >
              <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-center ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs font-semibold text-[#1765B3] mb-3">
                      <span className="font-mono">{srv.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className="uppercase tracking-[0.12em]">{srv.name}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#334653]">{srv.sectors.join(' / ')}</span>
                    </div>

                    <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.06] text-[#15334B] mb-5">
                      {srv.headline}
                    </h2>

                    <p className="text-base sm:text-lg text-[#293640] leading-relaxed mb-7">
                      {srv.summary}
                    </p>

                    <ul className="space-y-3 mb-9">
                      {srv.scopes.map((scope) => (
                        <li key={scope} className="flex items-start gap-3 text-sm sm:text-base text-[#15334B]">
                          <Check className="w-5 h-5 text-[#23B8CA] shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="font-medium">{scope}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={`/contact?service=${encodeURIComponent(mappedServiceParam)}`}
                        onClick={(e) =>
                          go(e, '/contact', undefined, { service: mappedServiceParam })
                        }
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1765B3] hover:bg-[#113453] text-white font-display font-extrabold text-sm tracking-wide transition-colors group"
                      >
                        <span>GET YOUR SERVICE ESTIMATE</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                      <a
                        href={BUSINESS_INFO.mainPhoneHref}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#B6C2CC] hover:border-[#1765B3] text-[#15334B] font-semibold text-sm tabular-nums transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#1765B3]" aria-hidden="true" />
                        <span>Call {BUSINESS_INFO.mainPhone}</span>
                      </a>
                    </div>
                  </div>

                  {/* Editorial Visual Column */}
                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="relative h-full min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden bg-[#113453] shadow-[0_24px_60px_rgba(17,52,83,0.12)]">
                      <ResilientImage
                        src={srv.image}
                        alt={srv.imageAlt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#113453]/90 via-[#113453]/40 to-transparent p-6">
                        <p className="text-xs text-[#EAF4F9]/90 font-medium">
                          {srv.isAuthenticSitePhoto
                            ? 'Field installation photography · Rahelu Plumbing & Heating Ltd.'
                            : `Architectural mechanical system visualization · ${srv.name}`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* HOURS & SERVICE DISPATCH TRANSPARENCY BAND */}
      <section className="py-16 bg-[#113453] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-start gap-4 max-w-2xl">
            <Clock className="w-7 h-7 text-[#47C9DC] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h2 className="font-display font-extrabold text-2xl text-white mb-2">
                Office Hours &amp; Service Scheduling
              </h2>
              <p className="text-sm sm:text-base text-[#B6C2CC] leading-relaxed">
                Our main Surrey office operates <strong>Monday to Saturday, 8:00 AM – 6:00 PM</strong> (Closed Sundays). For urgent after-hours service requests, please refer to the direct leadership cell numbers on our Contact page so we can confirm technician availability.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            onClick={(e) => go(e, '/contact')}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#113453] font-display font-extrabold text-sm tracking-wide whitespace-nowrap shrink-0 transition-colors group"
          >
            <span>BOOK A SERVICE CALL</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};
