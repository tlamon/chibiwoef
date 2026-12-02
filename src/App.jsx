import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import CookieConsent, { getCookieConsentValue } from "react-cookie-consent";
import { Link } from "react-router-dom";
import ReactGA from "react-ga4";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Tarieven from "./pages/Tarieven";
import TrimbeurtKatten from "./pages/TrimbeurtKatten";
import TrimbeurtHonden from "./pages/TrimbeurtHonden";
import WasEnSplash from "./pages/WasEnSplash";
import Kambeurt from "./pages/Kambeurt";
import Ontspanningsmassage from "./pages/Ontspanningsmassage";
import PuppyGewenning from "./pages/PuppyGewenning";
import Gewenning from "./pages/Gewenning";
import ServicePage from "./pages/services/ServicePage";
import BreedPage from "./pages/breeds/BreedPage";
import FciGroupPage from "./pages/breeds/FciGroupPage";
import Contact from "./pages/Contact";
import Huisregels from "./pages/Huisregels";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";

const GA_ID = "G-RCSNBD9NJN";
const META_PIXEL_ID = "2381406809270700";

function initGA() {
  ReactGA.initialize(GA_ID);
}

function initMetaPixel() {
  if (typeof window === "undefined") return;
  if (!META_PIXEL_ID) return;

  if (window.fbq) {
    return;
  }

  const fbq = function (...args) {
    if (fbq.callMethod) {
      fbq.callMethod.apply(fbq, args);
    } else {
      fbq.queue.push(args);
    }
  };

  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];

  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  const firstScript = document.getElementsByTagName("script")[0];
  firstScript.parentNode.insertBefore(script, firstScript);

  window.fbq("init", META_PIXEL_ID);
}

function trackMetaPageView() {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", "PageView");
  }
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
      }
    } else {
      window.scrollTo(0, 0);
    }
    if (getCookieConsentValue("chibiwoef_cookie_consent") === "true") {
      ReactGA.send({ hitType: "pageview", page: pathname });
      trackMetaPageView();
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useEffect(() => {
    if (getCookieConsentValue("chibiwoef_cookie_consent") === "true") {
      initGA();
      initMetaPixel();
    }
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tarieven" element={<Tarieven />} />
          <Route
            path="/diensten/trimbeurt-katten"
            element={<TrimbeurtKatten />}
          />
          <Route
            path="/diensten/trimbeurt-honden"
            element={<TrimbeurtHonden />}
          />
          <Route path="/diensten/was-en-splash" element={<WasEnSplash />} />
          <Route path="/diensten/kambeurt" element={<Kambeurt />} />
          <Route
            path="/diensten/ontspanningsmassage"
            element={<Ontspanningsmassage />}
          />
          <Route
            path="/diensten/puppy-gewenning"
            element={<PuppyGewenning />}
          />
          <Route path="/diensten/gewenning" element={<Gewenning />} />
          <Route path="/diensten/:slug" element={<ServicePage />} />
          <Route
            path="/diensten/trimbeurt-honden"
            element={<TrimbeurtHonden />}
          />
          <Route path="/diensten/:slug" element={<ServicePage />} />
          <Route path="/rassen/:slug" element={<BreedPage />} />
          <Route path="/fci/:groupSlug" element={<FciGroupPage />} />
          <Route path="/huisregels" element={<Huisregels />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <CookieConsent
          cookieName="chibiwoef_cookie_consent"
          location="bottom"
          buttonText="Accepteren"
          declineButtonText="Weigeren"
          enableDeclineButton
          onAccept={() => {
            initGA();
            initMetaPixel();
            ReactGA.send({
              hitType: "pageview",
              page: window.location.pathname,
            });
            trackMetaPageView();
          }}
          style={{
            background: "var(--teal-dark)",
            color: "#fff",
            fontSize: "0.875rem",
            alignItems: "center",
            gap: "1rem",
            padding: "1rem 1.5rem",
          }}
          buttonStyle={{
            background: "var(--ocre)",
            color: "#fff",
            fontFamily: "var(--font-body)",
            fontWeight: "700",
            fontSize: "0.875rem",
            borderRadius: "999px",
            padding: "0.5rem 1.25rem",
            border: "none",
            cursor: "pointer",
          }}
          declineButtonStyle={{
            background: "transparent",
            color: "rgba(255,255,255,0.7)",
            fontFamily: "var(--font-body)",
            fontSize: "0.875rem",
            border: "1px solid rgba(255,255,255,0.4)",
            borderRadius: "999px",
            padding: "0.5rem 1.25rem",
            cursor: "pointer",
          }}
        >
          Wij gebruiken cookies voor analytische doeleinden (Google Analytics)
          om onze website te verbeteren.{" "}
          <Link
            to="/privacy"
            style={{
              color: "rgba(255,255,255,0.85)",
              textDecoration: "underline",
            }}
          >
            Meer info
          </Link>
        </CookieConsent>
      </BrowserRouter>
    </HelmetProvider>
  );
}
