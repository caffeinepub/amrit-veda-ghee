import { Toaster } from "@/components/ui/sonner";
import AboutSection from "./components/AboutSection";
import BenefitsSection from "./components/BenefitsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import OrderSection from "./components/OrderSection";
import ProductsSection from "./components/ProductsSection";
import ReviewsSection from "./components/ReviewsSection";
import WhyChooseSection from "./components/WhyChooseSection";

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-sans">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <BenefitsSection />
        <WhyChooseSection />
        <ReviewsSection />
        <OrderSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}
