import About from "@/components/About";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA"
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";

export default function Home(){
  return(
    <div className="min-h-screen w-full relative">
      <Hero/>
      <About/>
      <Services/>
      <WhyChooseUs/>
      <Pricing/>
      <CTA/>
      <Contact/>
      
    </div>
  )
}