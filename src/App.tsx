import { Routes, Route } from "react-router";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Story from "./components/sections/Story";
import Services from "./components/sections/Services";
import WebDesign from "./components/sections/WebDesign";
import CTABanner from "./components/sections/CTABanner";
import Pricing from "./components/sections/Pricing";
import Insights from "./components/sections/Insights";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import VideoAdmin from "./pages/VideoAdmin";

function Home() {
  return (
    <main className="bg-[#E8E2CE]">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Story />
      <Services />
      <WebDesign />
      <CTABanner />
      <Pricing />
      <Insights />
      <Contact />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/videos" element={<VideoAdmin />} />
    </Routes>
  );
}
