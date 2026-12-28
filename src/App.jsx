import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CaseStudy from './components/CaseStudy';
import ResumePage from './components/ResumePage';
import NotFound from './components/NotFound';
import AskDrawer from './components/AskDrawer';

function HomePage({ dark }) {
  return (
    <main>
      <Hero />
      <Projects dark={dark} />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  const [askOpen, setAskOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <BrowserRouter>
      <PageLoader />
      <CustomCursor />
      <Navbar
        dark={dark}
        onToggle={() => setDark((d) => !d)}
      />

      <Routes>
        <Route path="/" element={<HomePage dark={dark} />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/work/:slug" element={<CaseStudy dark={dark} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <AskDrawer open={askOpen} onOpen={() => setAskOpen(true)} onClose={() => setAskOpen(false)} />
    </BrowserRouter>
  );
}

export default App;
