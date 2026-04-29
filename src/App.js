import React, { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Leistungen from "./pages/Leistungen";
import ServiceDetail from "./pages/ServiceDetail";
import Referenzen from "./pages/Referenzen";
import ProjectDetail from "./pages/ProjectDetail";
import UeberUns from "./pages/UeberUns";
import Karriere from "./pages/Karriere";
import Soziales from "./pages/Soziales";
import Kontakt from "./pages/Kontakt";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import AGB from "./pages/AGB";

function App() {
  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <main className="pt-[104px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/leistungen" element={<Leistungen />} />
            <Route path="/leistung/:slug" element={<ServiceDetail />} />
            <Route path="/referenzen" element={<Referenzen />} />
            <Route path="/projekt/:slug" element={<ProjectDetail />} />
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/karriere" element={<Karriere />} />
            <Route path="/soziales" element={<Soziales />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/agb" element={<AGB />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
