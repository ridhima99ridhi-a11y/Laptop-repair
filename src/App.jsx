import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import WhyUs from "./pages/Professionals";
import Professionals from "./pages/WhyUs";
import CTA from "./pages/CTA";
import PricingPlan from "./pages/PricingPlan";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import OurValue from "./pages/OurValue";
import Banner from "./pages/Banner";
import BookingModal from "./pages/BookingModal";

import Brands from "./pages/Brands";

function HomepageSections() {
  return (
    <>
      <Home />
      <About />
      <Professionals />
      <Services />
      <WhyUs />
      <CTA />
      <PricingPlan />
      <Testimonials />
      <OurValue />
      <Banner />
      <Contact />
      <BookingModal />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-white text-white min-h-screen">
        <Navbar />

        <Routes>
          {/* HOME PAGE (all sections) */}
          <Route path="/" element={<HomepageSections />} />

          {/* BRANDS PAGE */}
          <Route path="/brands" element={<Brands />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
