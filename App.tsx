import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import CaseStudies from './pages/CaseStudies';
import Insights from './pages/Insights';
import Contact from './pages/Contact';

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>MOG Business Consulting | Hero Product Strategy & Cross-Border Services</title>
        <meta name="description" content="MOG Business Consulting - Shanghai-based expert consulting firm. Specializing in hero product strategy, cross-border services, consumer insights, and business growth. Contact: +86 150 2163 6593" />
        <meta name="keywords" content="mog business consulting, mog consulting, hero product strategy, cross-border consulting, business consulting Shanghai, product development consulting, consumer insights, market research, global expansion, consulting services China" />
        <meta name="author" content="MOG (山原咨询)" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="MOG Business Consulting | Hero Product Strategy & Cross-Border Services" />
        <meta property="og:description" content="MOG Business Consulting - Expert consulting services in Shanghai. We help enterprises create market-leading products and expand globally." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://y0ri75vgx9bk.space.minimaxi.com" />
        <meta property="og:site_name" content="MOG Business Consulting" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MOG Business Consulting | Hero Product Strategy" />
        <meta name="twitter:description" content="Shanghai-based consulting firm specializing in hero product strategy and cross-border services." />
        <link rel="canonical" href="https://y0ri75vgx9bk.space.minimaxi.com" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "MOG Business Consulting",
            "alternateName": "MOG (山原咨询)",
            "description": "MOG Business Consulting - Shanghai-based consulting firm specializing in Hero Product Strategy, Cross-Border Services, Consumer Insights, and Product Development",
            "url": "https://y0ri75vgx9bk.space.minimaxi.com",
            "telephone": "+86-150-2163-6593",
            "email": "alicemog@163.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Shanghai",
              "addressRegion": "Shanghai",
              "addressCountry": "CN"
            },
            "areaServed": ["Worldwide", "China", "Asia"],
            "serviceType": ["Business Consulting", "Hero Product Strategy", "Cross-Border Services", "Consumer Insights", "Product Development", "Data Analytics", "Growth Strategy"],
            "priceRange": "$$",
            "openingHours": "Mo-Fr 09:00-18:00",
            "sameAs": []
          })}
        </script>
      </Helmet>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
