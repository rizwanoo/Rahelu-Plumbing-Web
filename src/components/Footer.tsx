import React from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, PageRoute, PRODUCT_CATEGORIES, SERVICE_DIVISIONS } from '../data/raheluData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string, queryParams?: Record<string, string>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, route: PageRoute, hash?: string, params?: Record<string, string>) => {
    e.preventDefault();
    onNavigate(route, hash, params);
  };

  return (
    <footer className="bg-[#113453] text-white border-t border-[#23B8CA]/25">
      {/* Conversion Strip */}
      <div className="border-b border-white/10 bg-[#15334B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#47C9DC] mb-2">
              Surrey &amp; Lower Mainland · Established {BUSINESS_INFO.foundedYear}
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Need plumbing, heating, or wholesale fixtures? Talk to Rahelu today.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={BUSINESS_INFO.mainPhoneHref}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-semibold text-sm tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4 text-[#47C9DC]" aria-hidden="true" />
              <span>{BUSINESS_INFO.mainPhone}</span>
            </a>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#23B8CA] hover:bg-[#47C9DC] text-[#113453] font-display font-extrabold text-sm tracking-wide transition-colors group"
            >
              <span>GET A FREE ESTIMATE</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Column 1: Brand Identity */}
        <div className="lg:col-span-4 space-y-5">
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="inline-flex items-center gap-3"
            aria-label="Rahelu Plumbing & Heating Ltd."
          >
            <img
              src={BUSINESS_INFO.assets.dropEmblem}
              alt=""
              aria-hidden="true"
              className="h-12 w-auto brightness-0 invert"
            />
            <img
              src={BUSINESS_INFO.assets.logoWhite}
              alt="Rahelu Plumbing & Heating Ltd."
              className="h-11 w-auto object-contain"
            />
          </a>

          <p className="text-sm text-[#B6C2CC] leading-relaxed max-w-sm">
            Founded in 1996 by brothers Malkit and Mukesh Rahelu. Full-service residential, commercial, and industrial plumbing, heating, gas fitting, fire sprinklers, ventilation, and wholesale &amp; retail plumbing supply showroom in Surrey, BC.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <img
              src={BUSINESS_INFO.assets.bbbSeal}
              alt="Better Business Bureau Accredited Business"
              className="h-11 w-auto rounded bg-white/95 p-1.5"
            />
          </div>
        </div>

        {/* Column 2: Pages & Mechanical Services */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.1em] text-[#47C9DC]">
            Services
          </h3>
          <ul className="space-y-2.5 text-sm text-[#B6C2CC]">
            {SERVICE_DIVISIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`/services#${s.id}`}
                  onClick={(e) => go(e, '/services', s.id)}
                  className="hover:text-white transition-colors"
                >
                  {s.name}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-white/10">
              <a
                href="/about"
                onClick={(e) => go(e, '/about')}
                className="text-white font-semibold hover:text-[#47C9DC] transition-colors"
              >
                About Rahelu &amp; Leadership
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Supply Showroom Categories */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.1em] text-[#47C9DC]">
            Products &amp; Supply
          </h3>
          <ul className="space-y-2.5 text-sm text-[#B6C2CC]">
            {PRODUCT_CATEGORIES.filter((c) => c !== 'All Products')
              .slice(0, 6)
              .map((cat) => (
                <li key={cat}>
                  <a
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    onClick={(e) => go(e, '/products', undefined, { category: cat })}
                    className="hover:text-white transition-colors"
                  >
                    {cat}
                  </a>
                </li>
              ))}
            <li>
              <a
                href="/products"
                onClick={(e) => go(e, '/products')}
                className="text-white font-semibold hover:text-[#47C9DC] transition-colors"
              >
                View Full Catalogue →
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Surrey Office & Showroom */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-display font-bold text-sm uppercase tracking-[0.1em] text-[#47C9DC]">
            Surrey Office &amp; Showroom
          </h3>
          <div className="space-y-3 text-sm text-[#B6C2CC]">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#47C9DC] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                {BUSINESS_INFO.addressLine1}
                <br />
                {BUSINESS_INFO.addressLine2}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#47C9DC] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.mainPhoneHref}
                className="text-white font-semibold hover:text-[#47C9DC] tabular-nums transition-colors"
              >
                {BUSINESS_INFO.mainPhone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#47C9DC] shrink-0" aria-hidden="true" />
              <a
                href={BUSINESS_INFO.emailHref}
                className="hover:text-white transition-colors break-all"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
            <div className="pt-2 text-xs text-[#B6C2CC]/80 space-y-1">
              <p>Monday – Saturday: 8:00 AM – 6:00 PM</p>
              <p>Sunday: Closed · Fax: {BUSINESS_INFO.fax}</p>
            </div>
            <div className="pt-2 flex items-center gap-4 text-xs font-semibold">
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#47C9DC] hover:text-white transition-colors"
              >
                Instagram ↗
              </a>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#47C9DC] hover:text-white transition-colors"
              >
                Facebook ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B6C2CC]/80">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a href="/" onClick={(e) => go(e, '/')} className="hover:text-white transition-colors">
              Home
            </a>
            <span aria-hidden="true">·</span>
            <a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-white transition-colors">
              About
            </a>
            <span aria-hidden="true">·</span>
            <a href="/services" onClick={(e) => go(e, '/services')} className="hover:text-white transition-colors">
              Services
            </a>
            <span aria-hidden="true">·</span>
            <a href="/products" onClick={(e) => go(e, '/products')} className="hover:text-white transition-colors">
              Products
            </a>
            <span aria-hidden="true">·</span>
            <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
