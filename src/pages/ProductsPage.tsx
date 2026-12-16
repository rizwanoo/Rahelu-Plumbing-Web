import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Phone, Search } from 'lucide-react';
import {
  BUSINESS_INFO,
  PageRoute,
  PRODUCT_CATALOG,
  PRODUCT_CATEGORIES,
  ProductItem,
  VERIFIED_BRANDS,
} from '../data/raheluData';
import { ResilientImage } from '../components/ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface ProductsPageProps {
  initialCategory?: string;
  onNavigate: (route: PageRoute, hash?: string, queryParams?: Record<string, string>) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ initialCategory, onNavigate }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory && (PRODUCT_CATEGORIES as readonly string[]).includes(initialCategory)
      ? initialCategory
      : 'All Products'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [quotePreference, setQuotePreference] = useState<'Supply + Installation' | 'Supply Only'>(
    'Supply + Installation'
  );

  useEffect(() => {
    if (initialCategory && (PRODUCT_CATEGORIES as readonly string[]).includes(initialCategory)) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.prod-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCT_CATALOG.filter((item) => {
      const matchesCat = selectedCategory === 'All Products' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const requestProductQuote = (product?: ProductItem) => {
    if (product) {
      onNavigate('/contact', undefined, {
        service: 'Plumbing Products / Supplies',
        product: `${product.name} (${product.sku})`,
        quoteOption: quotePreference,
      });
    } else {
      onNavigate('/contact', undefined, {
        service: 'Plumbing Products / Supplies',
        quoteOption: quotePreference,
      });
    }
  };

  return (
    <div ref={rootRef} className="bg-white text-[#293640]">
      {/* SHOWROOM HERO */}
      <section className="relative min-h-[62vh] flex items-end pt-32 pb-16 bg-[#0B2239] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={BUSINESS_INFO.assets.showroomHero}
            alt="Architectural bathroom and kitchen plumbing fixture showroom gallery"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-tr from-[#0B2239]/85 via-[#0B2239]/38 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <p className="prod-hero-item text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#47C9DC] mb-4">
            Wholesale &amp; Retail Plumbing Supply · Surrey Showroom
          </p>
          <h1 className="prod-hero-item font-display font-black text-white text-[clamp(2.4rem,4.9vw,4.3rem)] leading-[0.98] tracking-[-0.02em] max-w-3xl mb-6">
            QUALITY PRODUCTS.
            <br />
            BETTER VALUE.
            <br />
            <span className="text-[#47C9DC]">ONE DESTINATION.</span>
          </h1>
          <p className="prod-hero-item text-base sm:text-lg text-[#EAF4F9] max-w-2xl leading-relaxed mb-8">
            Explore plumbing fixtures, fittings, bathroom products, and kitchen solutions through Rahelu Plumbing &amp; Heating. Request competitive quotes with or without installation.
          </p>

          <div className="prod-hero-item flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => requestProductQuote()}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#113453] font-display font-extrabold text-sm sm:text-base tracking-wide transition-colors cursor-pointer group"
            >
              <span>REQUEST A PRODUCT QUOTE</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <a
              href="#catalogue"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-display font-extrabold text-sm sm:text-base tracking-wide transition-colors"
            >
              <span>EXPLORE OUR PRODUCT RANGE</span>
            </a>
          </div>
        </div>
      </section>

      {/* YOUR PLUMBING SUPPLY PARTNER — VALUE STRIP */}
      <section className="bg-[#EAF4F9] border-b border-[#B6C2CC]/45 py-8">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#1765B3] mb-1">
              Your Plumbing Supply Partner
            </p>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#15334B]">
              Supply-only counter pricing or turnkey supply &amp; installation by our licensed team.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs font-semibold text-[#334653] mr-1">Quote Mode:</span>
            <div className="inline-flex rounded-lg bg-white p-1 border border-[#B6C2CC]/60">
              {(['Supply + Installation', 'Supply Only'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setQuotePreference(mode)}
                  className={`px-3.5 py-2 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    quotePreference === mode
                      ? 'bg-[#1765B3] text-white'
                      : 'text-[#15334B] hover:bg-[#EAF4F9]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CATALOGUE */}
      <section id="catalogue" className="py-16 lg:py-24 bg-[#FAF9F5] scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          {/* Filter Controls + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-8 border-b border-[#B6C2CC]/50">
            <div
              role="tablist"
              aria-label="Product categories"
              className="flex flex-wrap items-center gap-2"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#113453] text-white shadow-sm'
                        : 'bg-white text-[#15334B] border border-[#B6C2CC]/50 hover:border-[#1765B3] hover:text-[#1765B3]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#334653] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fixtures, SKU, fittings..."
                aria-label="Search plumbing products"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#B6C2CC]/70 text-sm text-[#15334B] placeholder:text-[#334653]/60 focus:outline-none focus:border-[#1765B3]"
              />
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#B6C2CC]/50 p-12 text-center">
              <p className="font-display font-bold text-xl text-[#15334B] mb-2">
                No matching products in this filter
              </p>
              <p className="text-sm text-[#334653] mb-6">
                Our Surrey supply desk stocks additional models and contractor parts not listed individually online.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All Products');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 rounded-lg border border-[#1765B3] text-[#1765B3] font-bold text-sm cursor-pointer"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => requestProductQuote()}
                  className="px-5 py-2.5 rounded-lg bg-[#1765B3] text-white font-bold text-sm cursor-pointer"
                >
                  Ask Our Sales Team
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl border border-[#B6C2CC]/45 overflow-hidden flex flex-col justify-between hover:border-[#1765B3]/60 transition-colors"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#F0F3F5] overflow-hidden relative flex items-center justify-center">
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 pb-4">
                      {/* Clean zero-pill metadata line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#334653] mb-2">
                        <span className="font-mono font-medium text-[#1765B3]">{product.sku}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold">{product.category}</span>
                      </div>

                      <h3 className="font-display font-extrabold text-xl text-[#15334B] mb-2.5">
                        {product.name}
                      </h3>

                      <p className="text-sm text-[#293640] leading-relaxed mb-4">
                        {product.summary}
                      </p>

                      <ul className="space-y-1.5 pt-3 border-t border-[#B6C2CC]/35">
                        {product.specs.map((spec) => (
                          <li key={spec} className="flex items-start gap-2 text-xs text-[#334653]">
                            <Check className="w-3.5 h-3.5 text-[#23B8CA] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#FAF9F5] border-t border-[#B6C2CC]/35 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#334653]">{quotePreference}</span>
                    <button
                      type="button"
                      onClick={() => requestProductQuote(product)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1765B3] hover:bg-[#113453] text-white font-display font-extrabold text-xs tracking-wide transition-colors cursor-pointer group"
                    >
                      <span>REQUEST QUOTE</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONTRACTOR & WHOLESALE COUNTER SPOTLIGHT */}
      <section className="py-20 bg-[#113453] text-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#47C9DC] mb-3">
              Wholesale &amp; Contractor Desk
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.06] text-white mb-5">
              Need ABS or PEX fittings, shower bases, or bulk project fixtures?
            </h2>
            <p className="text-base text-[#B6C2CC] leading-relaxed mb-8">
              Visit our Surrey supply location at Unit #111 - 8299 129 Street or speak with Sharmila Nandani and our sales team to confirm current stock, pricing, and delivery or installation scheduling.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => requestProductQuote()}
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#113453] font-display font-extrabold text-sm tracking-wide transition-colors cursor-pointer group"
              >
                <span>CONTACT OUR SALES TEAM</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <a
                href={BUSINESS_INFO.mainPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-4 rounded-lg border border-white/25 hover:bg-white/10 text-white font-semibold text-sm tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#47C9DC]" aria-hidden="true" />
                <span>{BUSINESS_INFO.mainPhone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#15334B]">
              <ResilientImage
                src={BUSINESS_INFO.assets.basinInterior}
                alt="Stainless double sink and commercial chrome faucet supplied by Rahelu"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#15334B]">
              <ResilientImage
                src={BUSINESS_INFO.assets.tapInterior}
                alt="Precision chrome thermostatic tub filler and hand shower fixture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED BRAND PARTNERS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#1765B3] mb-2">
                Manufacturer Relationships
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#15334B]">
                Brands featured at Rahelu Plumbing &amp; Heating
              </h2>
            </div>
            <p className="text-xs text-[#334653]">
              Contact our showroom to verify current brand availability and order timelines.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {VERIFIED_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="rounded-xl border border-[#B6C2CC]/40 bg-[#FAF9F5] p-5 flex items-center justify-center min-h-[96px]"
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
