import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UIProvider } from '@/context/UIContext';
import MainLayout from '@/components/layout/MainLayout';
import Home from '@/pages/Home';
import Classes from '@/pages/Classes';
import Memberships from '@/pages/Memberships';
import Contact from '@/pages/Contact';

function App() {
  return (
    <UIProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/memberships" element={<Memberships />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </MainLayout>
      </Router>
    </UIProvider>
  );
}

export default App;
