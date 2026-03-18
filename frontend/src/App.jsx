import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './components/LandingPage';
import ResultsPage from './components/ResultsPage';
import './styles/global.css';

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [fileName, setFileName] = useState('');

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#16161f',
            color: '#f4f4ff',
            border: '1px solid #ffffff18',
            fontFamily: 'Cabinet Grotesk, sans-serif',
            fontSize: '14px',
          },
        }}
      />
      <AnimatePresence mode="wait">
        {!analysis ? (
          <LandingPage
            key="landing"
            onAnalysis={(data, name) => { setAnalysis(data); setFileName(name); }}
          />
        ) : (
          <ResultsPage
            key="results"
            analysis={analysis}
            fileName={fileName}
            onReset={() => setAnalysis(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
