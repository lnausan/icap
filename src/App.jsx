import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutUs from './components/AboutUs';
import NossosServicos from './components/NossosServicos';
import Profissionais from './components/Profissionais'; // Importa el componente
import CTASection from './components/CTASection';
import Founders from './components/Founders';
import Footer from './components/Footer';
import Workshops from './components/Workshops';
import '@fontsource/dancing-script';
import '@fontsource/sacramento';

const HomePage = () => (
  <>
    <Header />
    <HeroSection />
    <AboutUs />
    <NossosServicos />
    <Profissionais /> {/* Nueva sección */}
    <CTASection />
    <Footer />
  </>
);

const WorkshopsPage = () => (
  <>
    <Header />
    <Workshops />
    <Footer />
  </>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/workshops" element={<WorkshopsPage />} />
    </Routes>
  );
}

export default App;