import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./LegalLayout.css";

export default function LegalLayout({ title, subtitle, children }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="app legal-app">
      <Navbar />
      <main className="legal">
        <div className="legal__inner">
          <Link to="/" className="legal__back">
            ← Back to home
          </Link>
          <header className="legal__header">
            <h1 className="legal__title">{title}</h1>
            {subtitle ? <p className="legal__subtitle">{subtitle}</p> : null}
          </header>
          <div className="legal__body">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
