import React from "react";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Smart Preference-Based Product Recommender</h1>
      <p style={styles.paragraph}>
        Welcome to Recommender! We are passionate about helping users find the best products suited to their needs. Our mission is to provide accurate recommendations, detailed product information, and a seamless shopping experience.
      </p>
      <p style={styles.paragraph}>
        Our team consists of dedicated experts in technology, product research, and customer support. We continuously strive to improve our platform, ensuring that you get the most relevant and up-to-date information on every product.
      </p>
      <p style={styles.paragraph}>
        Thank you for trusting Recommender. We hope you enjoy exploring our curated selection of products!
      </p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "50px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
    lineHeight: "1.6",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
    textAlign: "center",
    color: "#333",
  },
  paragraph: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "15px",
  },
};

export default Home;
