import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { BRAND_LOGO } from "../data";
import { scrollToSection, scrollToProductByName } from "../utils/scrollToSection";
import "./Footer.css";

const PRODUCT_LINKS = ["VPN", "Antivirus", "WiFi"];

const COMPANY_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Refund Policy", to: "/refund" },
];

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: "Home" } });
      return;
    }
    scrollToSection("home");
  };

  const goProduct = (item) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: "Products", product: item } });
      return;
    }
    scrollToProductByName(item);
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer__main">
        <div className="footer__brand">
          <button
            type="button"
            className="footer__logo"
            onClick={goHome}
            aria-label="Back to top"
          >
            <img src={BRAND_LOGO} alt="Suite-X" className="footer__logo-img" />
          </button>
          <p className="footer__tagline">
            Military-grade VPN protection for everyone. Browse freely, stay anonymous,
            stay safe.
          </p>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Product</h4>
          <ul>
            {PRODUCT_LINKS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="footer__col-link"
                  onClick={() => goProduct(item)}
                >
                  {item === "VPN" ? "🔒 " : ""}
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Company</h4>
          <ul>
            {COMPANY_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="footer__col-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__divider" />
        <div className="footer__bottom-inner">
          <span>© {new Date().getFullYear()} Suite-X. All rights reserved.</span>
          <span>🔒 Your privacy is our mission</span>
        </div>
      </div>
    </footer>
  );
}
