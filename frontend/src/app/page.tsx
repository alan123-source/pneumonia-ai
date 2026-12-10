import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import Explainability from "@/components/home/Explainability";
import Disclaimer from "@/components/home/Disclaimer";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Explainability />
        <Disclaimer />
      </main>

      <Footer />
    </>
  );
}