import React, { useState } from "react";

function NavHeader({ brand, logo, links }) {
  const [isOpen, setIsOpen] = useState(false);

  const styles = {
    header: {
      backgroundColor: "#333",
      color: "#fff",
      padding: "10px 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    },
    brandContainer: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      textDecoration: "none",
      color: "#fff",
    },
    logo: {
      width: "32px",
      height: "32px",
      objectFit: "contain",
    },
    brandText: {
      fontSize: "20px",
      fontWeight: "bold",
    },
    nav: {
      display: "flex",
      gap: "20px",
    },
    navLink: {
      color: "#fff",
      textDecoration: "none",
      fontSize: "16px",
    },
    mobileMenuBtn: {
      display: "none",
      background: "none",
      border: "none",
      color: "#fff",
      fontSize: "22px",
      cursor: "pointer",
    },
    mobileNav: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      backgroundColor: "#444",
      padding: "10px 20px",
    },
  };

  return (
    <header style={styles.header}>
      {/* Brand Logo + Name */}
      <a href="/" style={styles.brandContainer}>
        {logo && <img src={logo} alt="logo" style={styles.logo} />}
        <span style={styles.brandText}>{brand}</span>
      </a>

      {/* Desktop Nav */}
      <nav className="desktop-nav" style={styles.nav}>
        {links.map((link, idx) => (
          <a key={idx} href={link.href} style={styles.navLink}>
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile Menu Toggle */}
      <button
        style={styles.mobileMenuBtn}
        className="mobile-menu-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <nav style={styles.mobileNav} className="mobile-nav">
          {links.map((link, idx) => (
            <a key={idx} href={link.href} style={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default NavHeader;
