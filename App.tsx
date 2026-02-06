import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { Icon } from './components/Icon';
import { CONTACT_PHONE } from './constants';

const App: React.FC = () => {
  return (
    <Router>
      <div className="font-sans text-charcoal bg-stone-50 min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </main>

        <Footer />

        {/* Floating WhatsApp / Contact Buttons */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4">
          <a 
            href={`https://wa.me/${CONTACT_PHONE.replace(/[^0-9]/g, '')}`}
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center justify-center"
            aria-label="Chat on WhatsApp"
          >
            <Icon name="message-circle" size={28} />
          </a>
          
          <a 
            href={`tel:${CONTACT_PHONE.replace(/[^0-9]/g, '')}`}
            className="md:hidden bg-terracotta-600 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center justify-center"
             aria-label="Call Now"
          >
            <Icon name="phone" size={28} />
          </a>
        </div>
      </div>
    </Router>
  );
};

export default App;