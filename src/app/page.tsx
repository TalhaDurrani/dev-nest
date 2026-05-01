
import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import ServicesBento from '@/components/services-bento';
import ProcessFlow from '@/components/process-flow';
import CaseStudiesBenefits from '@/components/case-studies-benefits';
import Pricing from '@/components/pricing';
import ContactForm from '@/components/contact-form';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#010a23]">
      <Navbar />
      
      <div id="home">
        <Hero />
      </div>

      <div className="relative">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-[#010a23] to-transparent pointer-events-none z-10" />
        <ServicesBento />
      </div>

      <ProcessFlow />
      
      <div id="about">
        <CaseStudiesBenefits />
      </div>

      <Pricing />
      
      <ContactForm />
      
      <Footer />
    </main>
  );
}
