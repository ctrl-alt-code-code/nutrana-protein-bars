import React, { useState } from "react";
import Header from "./components/Header";
import ProductSection from "./components/ProductSection";
import ContactSection from "./components/ContactSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import background from "./assets/images/background.jpg";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div
      className="font-poppins min-h-screen bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* Dark overlay for readability */}
      <div className="bg-black/40 min-h-screen">
        <Header setPage={setPage} />

        {page === "home" && <ProductSection />}
        {page === "about" && <AboutSection />}
        {page === "contact" && <ContactSection />}
        <Footer />
      </div>
    </div>
  );
}

export default App;
