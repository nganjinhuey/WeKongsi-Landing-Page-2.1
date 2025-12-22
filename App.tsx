import React from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import PainPoints from './components/PainPoints.tsx';
import Features from './components/Features.tsx';
import HospitalNetwork from './components/HospitalNetwork.tsx';
import Coverage from './components/Coverage.tsx';
import Impact from './components/Impact.tsx';
import Pricing from './components/Pricing.tsx';
import HowItWorks from './components/HowItWorks.tsx';
import Partners from './components/Partners.tsx';
import Testimonials from './components/Testimonials.tsx';
import Footer from './components/Footer.tsx';
import FloatingControls from './components/FloatingControls.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white">
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Features />
        <Coverage />
        <HospitalNetwork />
        <Impact />
        <Pricing />
        <HowItWorks />
        <Partners />
        <Testimonials />
      </main>
      <Footer />
      <FloatingControls />
    </div>
  );
};

export default App;