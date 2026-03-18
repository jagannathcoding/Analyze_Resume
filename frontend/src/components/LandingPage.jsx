import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';
import { Upload, Sparkles, Zap, Shield, BarChart3, ArrowRight, FileText, X } from 'lucide-react';
import LoaderOverlay from './LoaderOverlay';

//const API_URL = process.env.MODE==='development' ? process.env.REACT_APP_API_URL || 'http://localhost:5000';

const API_URL = process.env.NODE_ENV === 'development'
  ?  'http://localhost:5000'
  : '';

const features = [
  { icon: <BarChart3 size={18}/>, label: 'ATS Score', desc: 'Applicant tracking compatibility' },
  { icon: <Zap size={18}/>, label: 'Job Match %', desc: 'Role-wise fit analysis' },
  { icon: <Sparkles size={18}/>, label: 'AI Insights', desc: 'Powered by Gemini 1.5' },
  { icon: <Shield size={18}/>, label: 'Action Plan', desc: 'Prioritized improvements' },
];

export default function LandingPage({ onAnalysis }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback((accepted, rejected) => {
    if (rejected.length > 0) { toast.error('Only PDF or TXT files accepted (max 5MB)'); return; }
    setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'text/plain': ['.txt'] },
    maxSize: 5 * 1024 * 1024,
    multiple: false,
  });

  const handleAnalyze = async () => {
    if (!file) { toast.error('Please upload a resume first'); return; }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('resume', file);
      const res = await axios.post(`${API_URL}/api/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000,
      });
      if (res.data.success) {
        toast.success('Analysis complete!');
        onAnalysis(res.data.analysis, file.name);
      } else {
        throw new Error(res.data.error || 'Analysis failed');
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Server error — is backend running?');
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoaderOverlay />}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, y: -20 }}
        style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}
      >
        {/* Background orbs */}
        <div style={{
          position: 'fixed', top: '-20%', left: '-10%',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(124,109,250,0.12) 0%, transparent 70%)',
          pointerEvents: 'none', animation: 'glowPulse 4s ease-in-out infinite',
        }}/>
        <div style={{
          position: 'fixed', bottom: '-20%', right: '-10%',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(250,109,142,0.09) 0%, transparent 70%)',
          pointerEvents: 'none', animation: 'glowPulse 5s ease-in-out infinite 1s',
        }}/>
        <div style={{
          position: 'fixed', top: '40%', right: '20%',
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(109,250,205,0.06) 0%, transparent 70%)',
          pointerEvents: 'none', animation: 'glowPulse 6s ease-in-out infinite 2s',
        }}/>

        {/* Nav */}
        <nav style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 48px', borderBottom: '1px solid #ffffff0f',
          position: 'relative', zIndex: 10,
        }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'linear-gradient(135deg, #7c6dfa, #fa6d8e)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Sparkles size={16} color="#fff"/>
            </div>
            <span style={{ fontFamily: 'Clash Display', fontSize: 20, fontWeight: 700, color: '#f4f4ff' }}>
              ResumeAI
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              padding: '6px 16px', borderRadius: 20,
              background: 'rgba(124,109,250,0.1)',
              border: '1px solid rgba(124,109,250,0.25)',
              fontSize: 12, color: '#a78bfa', letterSpacing: '1.5px', fontWeight: 600,
            }}
          >
            GEMINI 1.5 FLASH
          </motion.div>
        </nav>

        {/* Hero */}
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '80px 24px 0', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 18px', borderRadius: 20,
              background: 'rgba(124,109,250,0.08)',
              border: '1px solid rgba(124,109,250,0.2)',
              marginBottom: 28, fontSize: 13, color: '#a78bfa',
            }}
          >
            <Zap size={13} fill="#a78bfa"/> AI-Powered Resume Intelligence
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              fontFamily: 'Clash Display', fontSize: 'clamp(40px, 7vw, 76px)',
              fontWeight: 700, lineHeight: 1.05, marginBottom: 24, color: '#f4f4ff',
            }}
          >
            Get Your Resume<br />
            <span className="grad-text">Brutally Scored</span><br />
            By AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ fontSize: 18, color: '#6b6b8a', maxWidth: 480, margin: '0 auto 60px', lineHeight: 1.7 }}
          >
            ATS score, job match %, keyword gaps, and a prioritized action plan — in under 10 seconds.
          </motion.p>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 56 }}
          >
            {features.map((f, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 18px', borderRadius: 12,
                background: '#0e0e14', border: '1px solid #ffffff0f',
                fontSize: 13, color: '#9898b0',
              }}>
                <span style={{ color: '#7c6dfa' }}>{f.icon}</span>
                <span style={{ fontWeight: 600, color: '#f4f4ff' }}>{f.label}</span>
                <span>{f.desc}</span>
              </div>
            ))}
          </motion.div>

          {/* Upload Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              background: '#0e0e14', border: '1px solid #ffffff0f',
              borderRadius: 24, padding: 40, maxWidth: 560, margin: '0 auto 24px',
              position: 'relative', overflow: 'hidden',
            }}
          >
            {/* Subtle top glow line */}
            <div style={{
              position: 'absolute', top: 0, left: '20%', right: '20%', height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(124,109,250,0.6), transparent)',
            }}/>

            {/* Dropzone */}
            <div
              {...getRootProps()}
              style={{
                border: `2px dashed ${isDragActive ? 'rgba(124,109,250,0.7)' : file ? 'rgba(109,250,205,0.4)' : '#ffffff18'}`,
                borderRadius: 16, padding: '40px 24px', cursor: 'pointer',
                transition: 'all 0.3s',
                background: isDragActive ? 'rgba(124,109,250,0.05)' : file ? 'rgba(109,250,205,0.03)' : 'transparent',
                marginBottom: 20,
              }}
            >
              <input {...getInputProps()} />
              {file ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexDirection: 'column' }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 14,
                    background: 'rgba(109,250,205,0.1)', border: '1px solid rgba(109,250,205,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <FileText size={24} color="#6dfacd"/>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#6dfacd', marginBottom: 4 }}>{file.name}</div>
                    <div style={{ fontSize: 13, color: '#6b6b8a' }}>{(file.size / 1024).toFixed(1)} KB • Ready to analyze</div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                    style={{
                      background: 'rgba(250,109,142,0.1)', border: '1px solid rgba(250,109,142,0.2)',
                      color: '#fa6d8e', borderRadius: 8, padding: '4px 12px', cursor: 'pointer',
                      fontSize: 12, display: 'flex', alignItems: 'center', gap: 4,
                    }}
                  >
                    <X size={12}/> Remove
                  </button>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 18,
                    background: 'rgba(124,109,250,0.1)', border: '1px solid rgba(124,109,250,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px', animation: 'float 3s ease-in-out infinite',
                  }}>
                    <Upload size={26} color="#7c6dfa"/>
                  </div>
                  <div style={{ fontFamily: 'Clash Display', fontSize: 18, fontWeight: 600, marginBottom: 8, color: '#f4f4ff' }}>
                    {isDragActive ? 'Drop it here!' : 'Drop your resume here'}
                  </div>
                  <div style={{ fontSize: 13, color: '#6b6b8a' }}>PDF or TXT • Max 5MB</div>
                  <div style={{
                    marginTop: 16, display: 'inline-block',
                    padding: '6px 16px', borderRadius: 8,
                    background: 'rgba(124,109,250,0.1)', border: '1px solid rgba(124,109,250,0.2)',
                    fontSize: 12, color: '#a78bfa', cursor: 'pointer',
                  }}>
                    or click to browse
                  </div>
                </div>
              )}
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              style={{
                width: '100%', padding: '16px 24px',
                background: file ? 'linear-gradient(135deg, #7c6dfa, #a78bfa)' : '#16161f',
                border: 'none', borderRadius: 14,
                color: file ? '#fff' : '#6b6b8a',
                fontFamily: 'Clash Display', fontSize: 17, fontWeight: 700,
                cursor: file ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s', letterSpacing: 0.3,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                boxShadow: file ? '0 8px 32px rgba(124,109,250,0.35)' : 'none',
              }}
              onMouseEnter={e => { if (file) e.target.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; }}
            >
              <Sparkles size={18}/>
              Analyze with AI
              <ArrowRight size={18}/>
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{ fontSize: 12, color: '#3a3a52' }}
          >
            Your resume is processed securely and never stored.
          </motion.p>
        </div>
      </motion.div>
    </>
  );
}
