import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageRoute } from './data/raheluData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';

function parseLocation(): {
  route: PageRoute;
  hash: string;
  params: Record<string, string>;
} {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const search = new URLSearchParams(window.location.search);
  const params: Record<string, string> = {};
  search.forEach((value, key) => {
    params[key] = value;
  });

  let route: PageRoute = '/';
  if (pathname === '/about') route = '/about';
  else if (pathname === '/services') route = '/services';
  else if (pathname === '/products') route = '/products';
  else if (pathname === '/contact') route = '/contact';

  return {
    route,
    hash: window.location.hash.replace(/^#/, ''),
    params,
  };
}

export default function App() {
  const [locationState, setLocationState] = useState(parseLocation);

  useEffect(() => {
    const onPopState = () => {
      setLocationState(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title, OpenGraph URL/title, and canonical link per route
  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      '/': 'Rahelu Plumbing & Heating Ltd. – Surrey BC Plumbing & Supply',
      '/about': 'About Us & Leadership | Rahelu Plumbing & Heating Ltd.',
      '/services': 'Mechanical & Plumbing Services | Rahelu Plumbing & Heating',
      '/products': 'Wholesale & Retail Plumbing Supply | Rahelu Plumbing & Heating',
      '/contact': 'Contact & Service Booking | Rahelu Plumbing & Heating Ltd.',
    };
    const nextTitle = titles[locationState.route];
    document.title = nextTitle;

    const currentUrl = window.location.origin + window.location.pathname;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', currentUrl);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', currentUrl);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', nextTitle);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', nextTitle);
  }, [locationState.route]);

  // Handle smooth anchor scrolling after route change
  useEffect(() => {
    if (locationState.hash) {
      const timer = window.setTimeout(() => {
        document.getElementById(locationState.hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [locationState.route, locationState.hash]);

  const handleNavigate = useCallback(
    (route: PageRoute, hash?: string, queryParams?: Record<string, string>) => {
      const sp = new URLSearchParams();
      if (queryParams) {
        Object.entries(queryParams).forEach(([k, v]) => {
          if (v) sp.set(k, v);
        });
      }
      const qs = sp.toString();
      const targetUrl = `${route}${qs ? `?${qs}` : ''}${hash ? `#${hash}` : ''}`;
      window.history.pushState({}, '', targetUrl);
      setLocationState({
        route,
        hash: hash || '',
        params: queryParams || {},
      });
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar currentRoute={locationState.route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {locationState.route === '/' && <HomePage onNavigate={handleNavigate} />}
        {locationState.route === '/about' && <AboutPage onNavigate={handleNavigate} />}
        {locationState.route === '/services' && <ServicesPage onNavigate={handleNavigate} />}
        {locationState.route === '/products' && (
          <ProductsPage
            initialCategory={locationState.params.category}
            onNavigate={handleNavigate}
          />
        )}
        {locationState.route === '/contact' && (
          <ContactPage
            initialService={locationState.params.service}
            initialProduct={locationState.params.product}
            initialQuoteOption={locationState.params.quoteOption}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
