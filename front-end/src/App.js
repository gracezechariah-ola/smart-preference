import React from "react";
import ProductList from "./components/ProductList";
import Phones from "./components/CollapsibleProductList";
import Preference from "./components/FilterSelector";



import NavHeader from "./components/shared/layout/NavHeader";
import Footer from "./components/shared/layout/Footer";
import logo from "./components/shared/images/bow-logo-inverted-rgb-1080px-w-72ppi.webp";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/shared/layout/Home";
import About from "./components/shared/layout/About-us";
import Contact from "./components/shared/layout/Contact-us";

function App() {
  return (
     <Router>
      <NavHeader
        brand="Recommender"
        logo={logo}
        links={[
          { label: "Home", href: "/" },
          { label: "Preference", href: "/pref" },         
          { label: "Products", href: "/products" },         
          { label: "Phones", href: "/phones" },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ]}
      />
      <div style={{ paddingBottom: "60px" }}> {/* Space for fixed footer */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pref" element={<Preference />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/phones" element={<Phones />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
