import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import Features from './pages/Features';
import About from './pages/About';
import Contact from './pages/Contact';
import HelpCenter from './pages/HelpCenter';
import Documentation from './pages/Documentation';
import Faq from './pages/Faq';
import Pricing from './pages/Pricing';
import Templates from './pages/Templates';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          
          
          {/* Main Website Routes */}
          <Route path="/*" element={
            <>
              <Navbar />
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Homepage />} />
                  <Route path="/features" element={<Features />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/templates" element={<Templates />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/help" element={<HelpCenter />} />
                  <Route path="/documentation" element={<Documentation />} />
                  <Route path="/faq" element={<Faq />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/terms" element={<Terms />} />
                </Routes>
              </AnimatePresence>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;