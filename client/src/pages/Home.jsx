
import HeroSection from "../components/home/HeroSection";
import LoanServices from "../components/home/LoanServices";
import HowItWorks from "../components/home/HowItWorks";
import ContactSection from "../components/home/ContactSection";
import EmiCalculator from "../features/calculator/EmiCalculator";
export default function Home() {
  return (
    <>
      <HeroSection />
      <LoanServices />
      <EmiCalculator />
      <HowItWorks />
      <ContactSection />
    </>
  );
}
