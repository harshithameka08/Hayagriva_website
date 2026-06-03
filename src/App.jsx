import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import DesignIdeasPage from './pages/DesignIdeasPage';
import DesignIdeaDetailsPage from './pages/DesignIdeaDetailsPage';
import ContactPage from './pages/ContactPage';

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Router>
      <Header onOpenModal={() => setModalOpen(true)} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceId" element={<ServiceDetailsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:projectSlug" element={<ProjectDetailsPage />} />
        <Route path="/design-ideas" element={<DesignIdeasPage />} />
        <Route path="/design-ideas/:ideaId" element={<DesignIdeaDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <ConsultationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </Router>
  );
}

export default App;

