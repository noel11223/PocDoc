import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Diseases from './pages/Diseases';
import About from './pages/About';
import Contact from './pages/Contact';
import DiseaseDetail from './pages/DiseaseDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#FBFBFB]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diseases" element={<Diseases />} />
          <Route path="/diseases/:id" element={<DiseaseDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;