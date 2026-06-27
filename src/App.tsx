import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { SEO } from './components/features/SEO';
import { CustomCursor } from './components/features/CustomCursor';
import { FloatingButtons } from './components/features/FloatingButtons';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { TreatmentProcess } from './components/sections/TreatmentProcess';
import { ConditionsWeTreat } from './components/sections/ConditionsWeTreat';
import { Statistics } from './components/sections/Statistics';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { AppointmentForm } from './components/sections/AppointmentForm';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

function App() {
  return (
    <HelmetProvider>
      <div className="relative w-full overflow-x-hidden selection:bg-primary selection:text-white">
        <SEO />
        <CustomCursor />
        
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <TreatmentProcess />
          <ConditionsWeTreat />
          <Statistics />
          <Testimonials />
          <FAQ />
          <AppointmentForm />
          <Contact />
        </main>
        
        <Footer />
        <FloatingButtons />
      </div>
    </HelmetProvider>
  );
}

export default App;
