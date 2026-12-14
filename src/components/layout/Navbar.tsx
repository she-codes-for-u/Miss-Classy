import { useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const navigationItems = [
  {
    label: "Home",
    path: "/",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />
      </svg>
    ),
  },
  {
    label: "Pre-Order",
    path: "/pre-order",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M5 4h14v17H5zM8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    label: "Shop",
    path: "/shop",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 8h16l-1 12H5L4 8ZM9 8a3 3 0 0 1 6 0" />
      </svg>
    ),
  },
  {
    label: "Available Goods",
    path: "/categories",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </svg>
    ),
  },
  {
    label: "New Arrivals",
    path: "/new-arrivals",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
      </svg>
    ),
  },
  {
    label: "Search",
    path: "/search",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
    ),
  },
  {
    label: "Profile",
    path: "/profile",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
      </svg>
    ),
  },
  {
    label: "Cart",
    path: "/cart",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 4h2l2.5 11h10L20 7H6" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="17" cy="20" r="1" />
      </svg>
    ),
  },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const goTo = (path: string) => {
    setMenuOpen(false);
    if (location.pathname !== path) navigate(path);
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
    setMenuOpen(false);
  };

  const renderNavigationItems = (className: string) =>
    navigationItems.map((item) => {
      const active =
        location.pathname === item.path ||
        (item.path === "/categories" &&
          location.pathname.startsWith("/categories/"));

      return (
        <button
          className={`${className}${active ? " is-active" : ""}`}
          key={item.path}
          onClick={() => goTo(item.path)}
          aria-label={item.label}
          aria-current={active ? "page" : undefined}
          title={sidebarCollapsed ? item.label : undefined}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      );
    });

  return (
    <>
      <div className="notice-bar">
        <div className="notice-track">
          Please note: Deliveries are Nation wide.
        </div>
      </div>
      <nav className="navbar" aria-label="Primary navigation">
        <aside
          className={`desktop-sidebar${sidebarCollapsed ? " is-collapsed" : ""}`}
          aria-label="Desktop navigation"
        >
          <div className="desktop-sidebar-brand">
            <img src="/images/logo.png" alt="" />
            <span>Miss Classy</span>
            <button
              className="sidebar-toggle"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              aria-label={
                sidebarCollapsed ? "Expand sidebar" : "Minimize sidebar"
              }
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? "Expand sidebar" : "Minimize sidebar"}
            >
              <svg viewBox="0 0 24 24">
                <path d="m14 5-7 7 7 7M7 12h14" />
              </svg>
            </button>
          </div>
          <div className="desktop-nav-links">
            {renderNavigationItems("desktop-nav-link")}
          </div>
        </aside>

        <button
          className="icon-button navbar-profile"
          onClick={() => goTo("/profile")}
          aria-label="Profile"
        >
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
          </svg>
        </button>
        <form className="navbar-search" role="search" onSubmit={submitSearch}>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search"
          />
          <button type="submit" aria-label="Submit search">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
        </form>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          ☰
        </button>
        <img src="/images/logo.png" alt="Miss Classy" className="navbar-logo" />
        <div className="navbar-links">
          {renderNavigationItems("navbar-link")}
        </div>

        {menuOpen && (
          <>
            <button
              className="mobile-menu-overlay"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            />
            <div
              className="mobile-menu"
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
            >
              <div className="mobile-menu-header">
                <span>Menu</span>
                <button
                  className="mobile-menu-close"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  ×
                </button>
              </div>
              {renderNavigationItems("mobile-nav-link")}
            </div>
          </>
        )}
      </nav>
    </>
  );
};

export default Navbar;
