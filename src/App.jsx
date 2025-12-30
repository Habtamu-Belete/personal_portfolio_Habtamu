import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About'; // አዲሱን ፋይል እዚህ Import አድርግ
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './components/Footer'; // Footer አስገባ
import './styles/App.css';
function App() {
  return (
    <Router>
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          // ... በ Routes ውስጥ እንዲህ ጨምረው
          <Route path="/about" element={<About />} />
          
        </Routes>
      </div>
      <Footer /> {/* Footer እዚህ ጋር ይገባል */}
    </Router>
  );
}

export default App;