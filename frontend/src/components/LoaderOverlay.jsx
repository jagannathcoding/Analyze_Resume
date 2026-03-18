import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { icon: '📄', label: 'Extracting resume content...' },
  { icon: '🧠', label: 'Running Gemini AI analysis...' },
  { icon: '📊', label: 'Calculating ATS compatibility...' },
  { icon: '🎯', label: 'Matching against job roles...' },
  { icon: '✨', label: 'Generating action plan...' },
];

export default function LoaderOverlay() {
  const [currentStep, setCurrentStep] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2000);
    const dotTimer = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);
    return () => { clearInterval(stepTimer); clearInterval(dotTimer); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(6,6,8,0.95)',
        backdropFilter: 'blur(20px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Spinning ring */}
      <div style={{ position: 'relative', marginBottom: 48 }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{
            width: 80, height: 80, borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: '#7c6dfa',
            borderRightColor: '#fa6d8e',
          }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute', inset: 8,
            borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: '#6dfacd',
            borderLeftColor: '#a78bfa',
          }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24,
        }}>
          {steps[currentStep].icon}
        </div>
      </div>

      <div style={{
        fontFamily: 'Clash Display', fontSize: 22, fontWeight: 700,
        marginBottom: 8, color: '#f4f4ff',
      }}>
        Analyzing your resume{dots}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={{ fontSize: 14, color: '#6b6b8a', marginBottom: 40 }}
        >
          {steps[currentStep].label}
        </motion.div>
      </AnimatePresence>

      {/* Step indicators */}
      <div style={{ display: 'flex', gap: 8 }}>
        {steps.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              width: i === currentStep ? 24 : 8,
              background: i <= currentStep ? '#7c6dfa' : '#1e1e2a',
            }}
            transition={{ duration: 0.3 }}
            style={{ height: 8, borderRadius: 4 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
