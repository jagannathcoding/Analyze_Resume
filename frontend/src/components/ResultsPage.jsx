import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { ArrowLeft, Download, RotateCcw, TrendingUp, AlertTriangle, CheckCircle, Zap, Target, Brain, FileSearch } from 'lucide-react';
import ScoreRing from './ScoreRing';
import AnimatedBar from './AnimatedBar';

const cardStyle = {
  background: '#0e0e14',
  border: '1px solid #ffffff0f',
  borderRadius: 20,
  padding: '28px 28px',
  position: 'relative',
  overflow: 'hidden',
};

const labelStyle = {
  fontSize: 11, fontWeight: 700, letterSpacing: '2px',
  color: '#6b6b8a', textTransform: 'uppercase', marginBottom: 20,
  display: 'flex', alignItems: 'center', gap: 8,
};

function getScoreColor(s) {
  if (s >= 75) return '#6dfacd';
  if (s >= 50) return '#ffb347';
  return '#fa6d8e';
}

function getPriorityColor(p) {
  if (p === 'High') return { bg: 'rgba(250,109,142,0.12)', color: '#fa6d8e', border: 'rgba(250,109,142,0.25)' };
  if (p === 'Medium') return { bg: 'rgba(255,179,71,0.12)', color: '#ffb347', border: 'rgba(255,179,71,0.25)' };
  return { bg: 'rgba(109,250,205,0.12)', color: '#6dfacd', border: 'rgba(109,250,205,0.25)' };
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: [0.4, 0, 0.2, 1] } }),
};

export default function ResultsPage({ analysis: a, fileName, onReset }) {
  const [activeTab, setActiveTab] = useState('overview');

  const sectionData = Object.entries(a.sections || {}).map(([key, val]) => ({
    subject: key.charAt(0).toUpperCase() + key.slice(1),
    score: val.score,
    feedback: val.feedback,
  }));

  const jobMatchData = Object.entries(a.job_match || {}).map(([role, score]) => ({
    name: role.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    score,
  }));

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Brain size={14}/> },
    { id: 'sections', label: 'Sections', icon: <FileSearch size={14}/> },
    { id: 'jobs', label: 'Job Match', icon: <Target size={14}/> },
    { id: 'actions', label: 'Action Plan', icon: <Zap size={14}/> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ minHeight: '100vh', position: 'relative' }}
    >
      {/* BG */}
      <div style={{
        position: 'fixed', top: '-20%', right: '-10%', width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(124,109,250,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(6,6,8,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid #ffffff0f',
        padding: '16px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <button
            onClick={onReset}
            style={{
              background: '#16161f', border: '1px solid #ffffff0f', color: '#9898b0',
              borderRadius: 10, padding: '8px 16px', cursor: 'pointer', fontSize: 13,
              display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Cabinet Grotesk',
            }}
          >
            <ArrowLeft size={14}/> Back
          </button>
          <div>
            <div style={{ fontFamily: 'Clash Display', fontSize: 16, fontWeight: 700 }}>{a.candidate_name}</div>
            <div style={{ fontSize: 12, color: '#6b6b8a' }}>{fileName}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700,
            background: 'rgba(124,109,250,0.1)', color: '#a78bfa', border: '1px solid rgba(124,109,250,0.2)',
          }}>
            {a.current_level}
          </div>
          <button
            onClick={onReset}
            style={{
              background: 'linear-gradient(135deg, #7c6dfa, #a78bfa)',
              border: 'none', color: '#fff', borderRadius: 10,
              padding: '8px 16px', cursor: 'pointer', fontSize: 13,
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: 'Cabinet Grotesk', fontWeight: 600,
            }}
          >
            <RotateCcw size={14}/> New Analysis
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 24px' }}>

        {/* Score Hero Row */}
        <motion.div
          custom={0} initial="hidden" animate="visible" variants={cardVariants}
          style={{ ...cardStyle, marginBottom: 24, display: 'grid', gridTemplateColumns: 'auto 1fr auto auto', gap: 40, alignItems: 'center' }}
        >
          <div style={{
            position: 'absolute', top: 0, left: '10%', right: '10%', height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(124,109,250,0.5), transparent)',
          }}/>
          <ScoreRing score={a.overall_score} size={150}/>
          <div>
            <h2 style={{ fontFamily: 'Clash Display', fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
              {a.candidate_name}
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {(a.top_roles || []).map((r, i) => (
                <span key={i} style={{
                  padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                  background: 'rgba(124,109,250,0.1)', color: '#a78bfa',
                  border: '1px solid rgba(124,109,250,0.2)',
                }}>{r}</span>
              ))}
            </div>
            <p style={{ fontSize: 14, color: '#6b6b8a', lineHeight: 1.7, maxWidth: 500 }}>{a.summary}</p>
          </div>
          <ScoreRing score={a.ats_score} size={110} label="ATS"/>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'Clash Display', fontSize: 40, fontWeight: 700,
              color: getScoreColor(a.overall_score),
              textShadow: `0 0 30px ${getScoreColor(a.overall_score)}44`,
            }}>
              {a.overall_score >= 75 ? 'Strong' : a.overall_score >= 50 ? 'Good' : 'Weak'}
            </div>
            <div style={{ fontSize: 12, color: '#6b6b8a', letterSpacing: '1px' }}>PROFILE</div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          custom={1} initial="hidden" animate="visible" variants={cardVariants}
          style={{ display: 'flex', gap: 4, marginBottom: 24, background: '#0e0e14', border: '1px solid #ffffff0f', borderRadius: 14, padding: 6 }}
        >
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1, padding: '10px 16px',
                background: activeTab === tab.id ? '#16161f' : 'transparent',
                border: activeTab === tab.id ? '1px solid #ffffff12' : '1px solid transparent',
                borderRadius: 10, color: activeTab === tab.id ? '#f4f4ff' : '#6b6b8a',
                cursor: 'pointer', fontSize: 13, fontWeight: 600,
                fontFamily: 'Cabinet Grotesk',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                transition: 'all 0.2s',
              }}
            >
              {tab.icon}{tab.label}
            </button>
          ))}
        </motion.div>

        {/* TAB: OVERVIEW */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}
          >
            {/* Radar */}
            <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants} style={cardStyle}>
              <div style={labelStyle}><TrendingUp size={14}/>Skills Radar</div>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={sectionData}>
                  <PolarGrid stroke="#1e1e2a" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b6b8a', fontSize: 12 }} />
                  <Radar name="Score" dataKey="score" stroke="#7c6dfa" fill="#7c6dfa" fillOpacity={0.2} strokeWidth={2}/>
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Strengths + Weaknesses */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants} style={cardStyle}>
                <div style={labelStyle}><CheckCircle size={14} color="#6dfacd"/>Strengths</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {(a.strengths || []).map((s, i) => (
                    <span key={i} style={{
                      padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                      background: 'rgba(109,250,205,0.08)', color: '#6dfacd',
                      border: '1px solid rgba(109,250,205,0.2)',
                    }}>✓ {s}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants} style={cardStyle}>
                <div style={labelStyle}><AlertTriangle size={14} color="#fa6d8e"/>Weaknesses</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {(a.weaknesses || []).map((w, i) => (
                    <span key={i} style={{
                      padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                      background: 'rgba(250,109,142,0.08)', color: '#fa6d8e',
                      border: '1px solid rgba(250,109,142,0.2)',
                    }}>✗ {w}</span>
                  ))}
                </div>
              </motion.div>

              <motion.div custom={5} initial="hidden" animate="visible" variants={cardVariants} style={cardStyle}>
                <div style={labelStyle}><Zap size={14} color="#ffb347"/>Missing Keywords</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {(a.missing_keywords || []).map((k, i) => (
                    <span key={i} style={{
                      padding: '5px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                      background: 'rgba(255,179,71,0.08)', color: '#ffb347',
                      border: '1px solid rgba(255,179,71,0.2)', fontFamily: 'monospace',
                    }}>{k}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* TAB: SECTIONS */}
        {activeTab === 'sections' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}
          >
            {sectionData.map((sec, i) => (
              <motion.div
                key={sec.subject}
                custom={i} initial="hidden" animate="visible" variants={cardVariants}
                style={cardStyle}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div style={{ fontFamily: 'Clash Display', fontSize: 18, fontWeight: 700 }}>{sec.subject}</div>
                  <div style={{
                    fontFamily: 'Clash Display', fontSize: 28, fontWeight: 700,
                    color: getScoreColor(sec.score),
                  }}>{sec.score}</div>
                </div>
                <AnimatedBar score={sec.score} height={8} delay={i * 100}/>
                <p style={{ fontSize: 13, color: '#6b6b8a', marginTop: 14, lineHeight: 1.7 }}>{sec.feedback}</p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* TAB: JOB MATCH */}
        {activeTab === 'jobs' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}
          >
            <motion.div custom={0} initial="hidden" animate="visible" variants={cardVariants} style={cardStyle}>
              <div style={labelStyle}><Target size={14}/>Role Match Chart</div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={jobMatchData} layout="vertical" margin={{ left: 0, right: 20 }}>
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: '#6b6b8a', fontSize: 11 }} axisLine={false} tickLine={false}/>
                  <YAxis type="category" dataKey="name" tick={{ fill: '#9898b0', fontSize: 12 }} axisLine={false} tickLine={false} width={130}/>
                  <Tooltip
                    contentStyle={{ background: '#16161f', border: '1px solid #ffffff0f', borderRadius: 10, fontFamily: 'Cabinet Grotesk' }}
                    labelStyle={{ color: '#f4f4ff' }}
                    formatter={(v) => [`${v}%`, 'Match']}
                  />
                  <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                    {jobMatchData.map((entry, i) => (
                      <Cell key={i} fill={getScoreColor(entry.score)}/>
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {jobMatchData.map((job, i) => (
                <motion.div
                  key={job.name}
                  custom={i} initial="hidden" animate="visible" variants={cardVariants}
                  style={{ ...cardStyle, padding: '20px 24px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{job.name}</span>
                    <span style={{
                      fontFamily: 'Clash Display', fontSize: 22, fontWeight: 700,
                      color: getScoreColor(job.score),
                    }}>{job.score}%</span>
                  </div>
                  <AnimatedBar score={job.score} height={6} delay={i * 80}/>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB: ACTIONS */}
        {activeTab === 'actions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            style={{ maxWidth: 700, margin: '0 auto' }}
          >
            {(a.improvements || []).map((item, i) => {
              const pc = getPriorityColor(item.priority);
              return (
                <motion.div
                  key={i}
                  custom={i} initial="hidden" animate="visible" variants={cardVariants}
                  style={{
                    ...cardStyle, marginBottom: 16,
                    display: 'flex', gap: 16, alignItems: 'flex-start',
                    borderLeft: `3px solid ${pc.color}`,
                    borderRadius: '0 20px 20px 0',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <span style={{
                      padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 800,
                      letterSpacing: '1px', background: pc.bg, color: pc.color,
                      border: `1px solid ${pc.border}`, whiteSpace: 'nowrap',
                    }}>
                      {item.priority.toUpperCase()}
                    </span>
                    <span style={{
                      width: 28, height: 28, borderRadius: '50%',
                      background: 'rgba(255,255,255,0.04)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 13, fontWeight: 700, color: '#6b6b8a',
                    }}>{i + 1}</span>
                  </div>
                  <p style={{ fontSize: 14, color: '#c8c8e0', lineHeight: 1.7, paddingTop: 4 }}>{item.action}</p>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
