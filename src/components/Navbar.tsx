import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS_INFO, PageRoute, PRODUCT_CATEGORIES, SERVICE_DIVISIONS } from '../data/raheluData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string, queryParams?: Record<string, string>) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'products' | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentRoute]);

  const isTransparent = !scrolled && !mobileOpen;

  const handleLinkClick = (
    e: React.MouseEvent,
    route: PageRoute,
    hash?: string,
    params?: Record<string, string>
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(route, hash, params);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#0B2239]/28 to-transparent text-white'
          : 'bg-white/95 backdrop-blur-md text-[#113453] border-b border-[#B6C2CC]/40 shadow-[0_8px_30px_rgba(11,34,57,0.08)]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-20 lg:h-24 flex items-center justify-between gap-8">
        {/* Zone 1: Large Prominent Original Rahelu Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#23B8CA]"
          aria-label="Rahelu Plumbing & Heating Ltd. Home"
        >
          <img
            src={BUSINESS_INFO.assets.dropEmblem}
            alt=""
            aria-hidden="true"
            className={`h-10 sm:h-11 lg:h-13 w-auto object-contain transition-all duration-300 ${
              isTransparent ? 'brightness-0 invert drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]' : ''
            }`}
          />
          <img
            src={isTransparent ? BUSINESS_INFO.assets.logoWhite : BUSINESS_INFO.assets.logoBlue}
            alt="Rahelu Plumbing & Heating Ltd."
            className={`h-9 sm:h-10 lg:h-12 w-auto object-contain ${
              isTransparent ? 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]' : ''
            }`}
          />
        </a>

        {/* Zone 2: Horizontal Navigation with Accessible Hover Dropdowns */}
        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center gap-7 text-[13px] font-bold tracking-[0.05em] ${
            isTransparent ? '[text-shadow:0_1px_6px_rgba(11,34,57,0.65)]' : ''
          }`}
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
              currentRoute === '/'
                ? isTransparent
                  ? 'text-[#47C9DC]'
                  : 'text-[#1765B3]'
                : isTransparent
                  ? 'text-white hover:text-[#47C9DC]'
                  : 'text-[#113453] hover:text-[#1765B3]'
            }`}
          >
            HOME
            {currentRoute === '/' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#23B8CA]" />
            )}
          </a>

          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
              currentRoute === '/about'
                ? isTransparent
                  ? 'text-[#47C9DC]'
                  : 'text-[#1765B3]'
                : isTransparent
                  ? 'text-white hover:text-[#47C9DC]'
                  : 'text-[#113453] hover:text-[#1765B3]'
            }`}
          >
            ABOUT
            {currentRoute === '/about' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#23B8CA]" />
            )}
          </a>

          {/* SERVICES Dropdown with zero-gap hover bridge */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="/services"
              onClick={(e) => handleLinkClick(e, '/services')}
              aria-expanded={openDropdown === 'services'}
              className={`relative py-3 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                currentRoute === '/services'
                  ? isTransparent
                    ? 'text-[#47C9DC]'
                    : 'text-[#1765B3]'
                  : isTransparent
                    ? 'text-white hover:text-[#47C9DC]'
                    : 'text-[#15334B] hover:text-[#1765B3]'
              }`}
            >
              SERVICES
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {currentRoute === '/services' && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#23B8CA]" />
              )}
            </a>

            {openDropdown === 'services' && (
              <div className="absolute top-full left-0 pt-1 w-72 z-50">
                <div className="bg-white text-[#15334B] rounded-xl shadow-[0_20px_50px_rgba(17,52,83,0.18)] border border-[#B6C2CC]/40 py-2 overflow-hidden">
                  <a
                    href="/services"
                    onClick={(e) => handleLinkClick(e, '/services')}
                    className="block px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1765B3] bg-[#EAF4F9]/60 hover:bg-[#EAF4F9] transition-colors"
                  >
                    All Mechanical Services →
                  </a>
                  {SERVICE_DIVISIONS.map((srv) => (
                    <a
                      key={srv.id}
                      href={`/services#${srv.id}`}
                      onClick={(e) => handleLinkClick(e, '/services', srv.id)}
                      className="flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#15334B] hover:bg-[#EAF4F9]/70 hover:text-[#1765B3] transition-colors"
                    >
                      <span>{srv.name}</span>
                      <span className="font-mono text-xs text-[#334653]/60">{srv.index}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* PRODUCTS Dropdown with zero-gap hover bridge */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('products')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="/products"
              onClick={(e) => handleLinkClick(e, '/products')}
              aria-expanded={openDropdown === 'products'}
              className={`relative py-3 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                currentRoute === '/products'
                  ? isTransparent
                    ? 'text-[#47C9DC]'
                    : 'text-[#1765B3]'
                  : isTransparent
                    ? 'text-white hover:text-[#47C9DC]'
                    : 'text-[#15334B] hover:text-[#1765B3]'
              }`}
            >
              PRODUCTS
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === 'products' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              {currentRoute === '/products' && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#23B8CA]" />
              )}
            </a>

            {openDropdown === 'products' && (
              <div className="absolute top-full left-0 pt-1 w-72 z-50">
                <div className="bg-white text-[#15334B] rounded-xl shadow-[0_20px_50px_rgba(17,52,83,0.18)] border border-[#B6C2CC]/40 py-2 overflow-hidden">
                  <a
                    href="/products"
                    onClick={(e) => handleLinkClick(e, '/products')}
                    className="block px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#1765B3] bg-[#EAF4F9]/60 hover:bg-[#EAF4F9] transition-colors"
                  >
                    Full Supply Showroom →
                  </a>
                  {PRODUCT_CATEGORIES.filter((c) => c !== 'All Products').map((cat) => (
                    <a
                      key={cat}
                      href={`/products?category=${encodeURIComponent(cat)}`}
                      onClick={(e) => handleLinkClick(e, '/products', undefined, { category: cat })}
                      className="block px-4 py-2 text-sm font-semibold text-[#15334B] hover:bg-[#EAF4F9]/70 hover:text-[#1765B3] transition-colors"
                    >
                      {cat}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
              currentRoute === '/contact'
                ? isTransparent
                  ? 'text-[#47C9DC]'
                  : 'text-[#1765B3]'
                : isTransparent
                  ? 'text-white hover:text-[#47C9DC]'
                  : 'text-[#15334B] hover:text-[#1765B3]'
            }`}
          >
            CONTACT
            {currentRoute === '/contact' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#23B8CA]" />
            )}
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={`hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-lg font-display font-extrabold text-sm tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 group ${
              isTransparent
                ? 'bg-[#23B8CA] text-[#113453] hover:bg-[#47C9DC] shadow-[0_8px_24px_rgba(35,184,202,0.35)]'
                : 'bg-[#1765B3] text-white hover:bg-[#113453] shadow-[0_8px_20px_rgba(23,101,179,0.22)]'
            }`}
          >
            <span>BOOK A SERVICE</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors ${
              isTransparent
                ? 'bg-white/15 text-white hover:bg-white/25'
                : 'bg-[#EAF4F9] text-[#15334B] hover:bg-[#D6E8F3]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-[#15334B] border-t border-[#B6C2CC]/40 px-6 py-6 shadow-xl">
          <div className="flex flex-col space-y-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`py-3 px-3 rounded-lg font-display font-extrabold text-lg ${
                currentRoute === '/' ? 'bg-[#EAF4F9] text-[#1765B3]' : 'hover:bg-[#F0F3F5]'
              }`}
            >
              HOME
            </a>
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, '/about')}
              className={`py-3 px-3 rounded-lg font-display font-extrabold text-lg ${
                currentRoute === '/about' ? 'bg-[#EAF4F9] text-[#1765B3]' : 'hover:bg-[#F0F3F5]'
              }`}
            >
              ABOUT
            </a>
            <a
              href="/services"
              onClick={(e) => handleLinkClick(e, '/services')}
              className={`py-3 px-3 rounded-lg font-display font-extrabold text-lg ${
                currentRoute === '/services' ? 'bg-[#EAF4F9] text-[#1765B3]' : 'hover:bg-[#F0F3F5]'
              }`}
            >
              SERVICES
            </a>
            <a
              href="/products"
              onClick={(e) => handleLinkClick(e, '/products')}
              className={`py-3 px-3 rounded-lg font-display font-extrabold text-lg ${
                currentRoute === '/products' ? 'bg-[#EAF4F9] text-[#1765B3]' : 'hover:bg-[#F0F3F5]'
              }`}
            >
              PRODUCTS &amp; SUPPLY
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className={`py-3 px-3 rounded-lg font-display font-extrabold text-lg ${
                currentRoute === '/contact' ? 'bg-[#EAF4F9] text-[#1765B3]' : 'hover:bg-[#F0F3F5]'
              }`}
            >
              CONTACT
            </a>

            <div className="pt-4 border-t border-[#B6C2CC]/40 flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.mainPhoneHref}
                className="py-3 px-4 rounded-lg bg-[#EAF4F9] text-[#113453] font-bold text-center tabular-nums"
              >
                Call Office: {BUSINESS_INFO.mainPhone}
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="py-3.5 px-4 rounded-lg bg-[#1765B3] text-white font-display font-extrabold text-center inline-flex items-center justify-center gap-2"
              >
                <span>BOOK A SERVICE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
