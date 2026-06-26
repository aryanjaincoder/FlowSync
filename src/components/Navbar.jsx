import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#" className="nav-logo" aria-label="FlowSync home">
          <div className="logo-mark">
            <img src="/cube-16-solid.svg" alt="" width="20" height="20" style={{ filter: "brightness(10)" }} aria-hidden="true" />
          </div>
          <span className="logo-text">FlowSync</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Testimonials</a>
        </nav>

        <button className="btn-primary">
          Get started free
          <img src="/chevron-right.svg" alt="" width="14" height="14" aria-hidden="true"
            style={{ filter: "brightness(0) saturate(100%)", opacity: 0.7 }} />
        </button>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          {menuOpen
            ? <img src="/x-mark.svg" alt="" width="22" height="22" aria-hidden="true" style={{ filter: "brightness(0) invert(0.3)" }} />
            : <span className="hamburger-bars" aria-hidden="true"/>
          }
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav className="nav-mobile" aria-label="Mobile navigation">
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
          <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            Get started free
            <img src="/chevron-right.svg" alt="" width="14" height="14" aria-hidden="true"
              style={{ filter: "brightness(0)", opacity: 0.6 }} />
          </button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;