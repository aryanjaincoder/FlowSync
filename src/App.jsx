import { useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

const useSEO = () => {
  useEffect(() => {
    document.title = "FlowSync — AI-Powered Data Automation Platform";

    const setMeta = (name, content, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    const setJsonLd = (data) => {
      const id = "json-ld-org";
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement("script");
        el.id = id;
        el.type = "application/ld+json";
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data);
    };

    setMeta("viewport",    "width=device-width, initial-scale=1");
    setMeta("theme-color", "#114C5A");
    setMeta(
      "description",
      "AI-powered workflow automation platform. Eliminate manual data entry, reduce errors by 90%, and free your team to do their best work."
    );
    setMeta("robots", "index, follow");

    setLink("canonical", "https://dataflow.io");

    setMeta("og:title",       "FlowSync — AI-Powered Data Automation",         true);
    setMeta("og:description", "Automate workflows with AI. Trusted by 12,000+ teams worldwide.", true);
    setMeta("og:type",        "website",                                        true);
    setMeta("og:url",         "https://dataflow.io",                            true);
    setMeta("og:image",       "https://dataflow.io/og-image.png",               true);
    setMeta("og:image:width", "1200",                                           true);
    setMeta("og:image:height","630",                                            true);

    setMeta("twitter:card",        "summary_large_image");
    setMeta("twitter:title",       "FlowSync — AI-Powered Data Automation");
    setMeta("twitter:description", "Automate workflows with AI. Trusted by 12,000+ teams worldwide.");
    setMeta("twitter:image",       "https://dataflow.io/og-image.png");

    let favicon = document.querySelector("link[rel='icon']");
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.type = "image/svg+xml";
    favicon.href = "/cube-16-solid.svg";

    setJsonLd({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "FlowSync",
      "url": "https://dataflow.io",
      "description": "AI-powered workflow automation platform. Eliminate manual data entry, reduce errors by 90%.",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "offers": [
        {
          "@type": "Offer",
          "name": "Starter",
          "price": "29",
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "billingDuration": "P1M"
          }
        },
        {
          "@type": "Offer",
          "name": "Professional",
          "price": "79",
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "billingDuration": "P1M"
          }
        },
        {
          "@type": "Offer",
          "name": "Enterprise",
          "price": "199",
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "billingDuration": "P1M"
          }
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "12000"
      },
      "publisher": {
        "@type": "Organization",
        "name": "FlowSync Inc.",
        "url": "https://dataflow.io",
        "logo": {
          "@type": "ImageObject",
          "url": "https://dataflow.io/cube-16-solid.svg"
        }
      }
    });
  }, []);
};

const useScrollReveal = () => {
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".section, .stats-strip, .cta-banner"
    );

    const fallback = setTimeout(() => {
      targets.forEach(el => el.classList.add("revealed"));
    }, 600);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach(el => observer.observe(el));

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);
};

const useHeroEntry = () => {
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const hero = document.querySelector(".hero");
      if (hero) hero.classList.add("hero-entered");
    });
    return () => cancelAnimationFrame(raf);
  }, []);
};

export default function App() {
  useSEO();
  useScrollReveal();
  useHeroEntry();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />

        <section className="stats-strip" aria-label="Platform statistics">
          <Stats />
        </section>

        <Features />
        <Pricing />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}