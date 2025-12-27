import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CoverSlide, IntroSlide } from './slides/Part1';
import { JailbreakingDef, JailbreakingTech, JailbreakingVLM, JailbreakingDefense } from './slides/Jailbreaking';
import { RAGDef, RAGWorkflow, RAGAdvances, RAGMultimodal, RAGChallenges } from './slides/RAG';
import { Connection, Conclusion, EndSlide } from './slides/Conclusion';
import { ModalProvider } from './components/ModalProvider';

const slides = [
  CoverSlide,
  IntroSlide,
  JailbreakingDef,
  JailbreakingTech,
  JailbreakingVLM,
  JailbreakingDefense,
  RAGDef,
  RAGWorkflow,
  RAGAdvances,
  RAGMultimodal,
  RAGChallenges,
  Connection,
  Conclusion,
  EndSlide
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="w-screen h-screen bg-slate-900 text-white overflow-hidden relative">
      <ModalProvider>
        <AnimatePresence mode="wait">
          <CurrentSlideComponent key={currentSlide} />
        </AnimatePresence>
      </ModalProvider>

      {/* Navigation Controls */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 text-slate-500 z-50">
        <button 
          onClick={() => setCurrentSlide(Math.max(currentSlide - 1, 0))}
          className="hover:text-primary transition-colors disabled:opacity-30"
          disabled={currentSlide === 0}
        >
          قبلی
        </button>
        <span className="font-mono text-sm">
          {currentSlide + 1} / {slides.length}
        </span>
        <button 
          onClick={() => setCurrentSlide(Math.min(currentSlide + 1, slides.length - 1))}
          className="hover:text-primary transition-colors disabled:opacity-30"
          disabled={currentSlide === slides.length - 1}
        >
          بعدی
        </button>
      </div>
    </div>
  );
}

export default App;
