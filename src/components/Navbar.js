import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { BRAND_LOGO } from "../data";
import { scrollToSection, scrollToProductIndex } from "../utils/scrollToSection";
import "./Navbar.css";

const links = ["Home", "Features", "Products"];

const pageLinks = [
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Refund Policy", to: "/refund" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const goTo = (label) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: label } });
      setMenuOpen(false);
      return;
    }

    if (label === "Products") scrollToProductIndex(0);
    else scrollToSection(label);
    setMenuOpen(false);
  };

  const goPage = (to) => {
    navigate(to);
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className={"navbar" + (scrolled ? " navbar--scrolled" : "")}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="navbar__inner">
        <div
          className="navbar__brand"
          onClick={() => goTo("Home")}
          onKeyDown={(e) => e.key === "Enter" && goTo("Home")}
          role="button"
          tabIndex={0}
        >
          <img src={BRAND_LOGO} alt="Suite-X" className="navbar__brand-logo" />
        </div>

        <ul className="navbar__links">
          {links.map((l) => (
            <li key={l}>
              <button type="button" className="navbar__link" onClick={() => goTo(l)}>
                <span>{l}</span>
                <div className="navbar__link-line" />
              </button>
            </li>
          ))}
        </ul>

        <button
          className="navbar__ham"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="menu"
        >
          <span className={menuOpen ? "ham-line open-1" : "ham-line"} />
          <span className={menuOpen ? "ham-line open-2" : "ham-line"} />
          <span className={menuOpen ? "ham-line open-3" : "ham-line"} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((l) => (
              <div key={l} className="navbar__mobile-link" onClick={() => goTo(l)}>
                {l}
              </div>
            ))}
            <div className="navbar__mobile-divider" />
            {pageLinks.map((item) => (
              <div
                key={item.to}
                className="navbar__mobile-link"
                onClick={() => goPage(item.to)}
              >
                {item.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
