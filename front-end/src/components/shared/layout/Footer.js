import React from "react";

function Footer() {
  const styles = {
    footer: {
      position: "fixed",
      bottom: 0,
      left: 0,
      width: "100%",
      backgroundColor: "#333",
      color: "#fff",
      textAlign: "center",
      padding: "12px 0",
      fontSize: "14px",
      boxShadow: "0 -2px 5px rgba(0,0,0,0.2)",
    },
  };

  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} Recommender. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
