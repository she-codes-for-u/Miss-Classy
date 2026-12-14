import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer-main">
      <div className="site-footer-brand">
        <Link to="/" className="site-footer-logo">
          <img src="/images/logo.png" alt="" />
          <span>Miss Classy</span>
        </Link>
        <p>Everyday finds, thoughtfully selected to make life a little classier.</p>
      </div>

      <nav className="site-footer-links" aria-label="Footer navigation">
        <h2>Explore</h2>
        <Link to="/shop">Shop</Link>
        <Link to="/categories">Available Goods</Link>
        <Link to="/new-arrivals">New Arrivals</Link>
        <Link to="/pre-order">Pre-Order</Link>
      </nav>

      <div className="site-footer-social">
        <h2>Connect with us</h2>
        <div className="social-links">
          <a href="#" aria-label="WhatsApp" className="whatsapp">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.66 15L2 22l5.16-1.35A10 10 0 1 0 12 2Z" />
              <path d="M8.2 7.6c.4-.4.8-.2 1 .2l.8 1.4c.2.3.1.6-.2.9l-.5.5c.6 1.1 1.5 2 2.6 2.6l.5-.5c.3-.3.6-.4.9-.2l1.4.8c.4.2.6.6.2 1-.5.7-1.2 1-2 .8-2.8-.7-5-2.9-5.7-5.7-.1-.8.2-1.5 1-2Z" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>
          <a href="#" aria-label="Facebook" className="facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M13.5 20v-7h2.4l.4-3h-2.8V8.1c0-.9.3-1.5 1.6-1.5h1.3V4c-.2 0-1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V10H9v3h2v7h2.5Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    <div className="site-footer-bottom">
      <span>© {new Date().getFullYear()} Miss Classy. All rights reserved.</span>
      <Link to="/profile">My account</Link>
    </div>
  </footer>
);

export default Footer;