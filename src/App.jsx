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
import Mentoria from './components/Mentoria';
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

const MentoriaPage = () => (
  <>
    <Header />
    <Mentoria />
    <Footer />
  </>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/workshops" element={<WorkshopsPage />} />
      <Route path="/mentorias" element={<MentoriaPage />} />
    </Routes>
  );
}

export default App;