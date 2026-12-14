 import { useCallback, useEffect, useState } from "react";
 import type { FormEvent } from "react";
import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Category from "./pages/Category";
import Collection from "./pages/Collection";
import Shop from "./pages/Shop";
import PreOrder from "./pages/PreOrder";
import NewArrivals from "./pages/NewArrivals";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

const HERO_MESSAGE_DISMISSED_KEY = "miss-classy-hero-message-dismissed";

const Home = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [heroMessageDismissed, setHeroMessageDismissed] = useState(
    () => window.localStorage.getItem(HERO_MESSAGE_DISMISSED_KEY) === "true",
  );
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const dismissHeroMessage = useCallback(() => {
    window.localStorage.setItem(HERO_MESSAGE_DISMISSED_KEY, "true");
    setHeroMessageDismissed(true);
  }, []);
  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterStatus(
      "Newsletter sign-up is not connected yet. Your email has not been submitted.",
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 5000);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (showSplash || heroMessageDismissed) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissHeroMessage();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [dismissHeroMessage, heroMessageDismissed, showSplash]);
  if (showSplash) return <SplashScreen />;
  return (
    <>
      <Navbar />
      <section className="hero-section">
        <div className="hero-image-container" />
      </section>
      <section className="category-section">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          {[
            { name: "Accessories", image: "/images/Accercories.png" },
            { name: "Beauty", image: "/images/Beauty.png" },
            { name: "Student Essentials", image: "/images/back-to-school.png" },
            { name: "Home & Lifestyle", image: "/images/Home&lifestyle.png" },
            { name: "Shoes & Bags", image: "/images/bags&shoe.png" },
            { name: "Nails", image: "/images/nails.png" },
            { name: "Skin Care", image: "/images/skin-care.jpeg" },
            { name: "Clothing", image: "/images/Clothing.png" },
          ].map((category) => (
            <button className="category-card" key={category.name}>
              <div className="category-image">
                <img src={category.image} alt={category.name} loading="eager" />
              </div>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </section>
      <Footer />
      {!heroMessageDismissed && (
        <div
          className="newsletter-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              dismissHeroMessage();
            }
          }}
        >
          <section
            className="newsletter-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hero-message-title"
          >
            <button
              className="newsletter-close"
              onClick={dismissHeroMessage}
              type="button"
              aria-label="Close welcome popup"
              autoFocus
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
            <h2 id="hero-message-title">Everything classy All In One Place.</h2>
            <p>
              Discover cute, affordable and carefully selected everyday
              products of your choice
            </p>
            <h3 className="newsletter-form-title">Join our newsletter</h3>
            <p className="newsletter-invitation">
              Get updates on new arrivals, special offers, and more.
            </p>
            <form className="newsletter-form" onSubmit={submitNewsletter}>
              <label htmlFor="newsletter-email">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={newsletterEmail}
                onChange={(event) => {
                  setNewsletterEmail(event.target.value);
                  setNewsletterStatus("");
                }}
                required
              />
              <button type="submit">Join newsletter</button>
            </form>
            {newsletterStatus && (
              <p className="newsletter-status" role="status">
                {newsletterStatus}
              </p>
            )}
          </section>
        </div>
      )}
    </>
  );
};

const SiteLayout = () => {
  const location = useLocation();

  return (
    <>
      {location.pathname !== "/" && <Navbar />}
      <Outlet />
      {location.pathname !== "/" && <Footer />}
    </>
  );
};

const App = () => (
  <Routes>
    <Route element={<SiteLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/categories" element={<Category />} />
      <Route path="/categories/:collection" element={<Collection />} />
      <Route path="/pre-order" element={<PreOrder />} />
      <Route path="/new-arrivals" element={<NewArrivals />} />
      <Route path="/search" element={<Search />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
export default App;
