import React, { useEffect, useState } from 'react';

function getColor(score) {
  if (score >= 75) return '#6dfacd';
  if (score >= 50) return '#ffb347';
  return '#fa6d8e';
}

export default function ScoreRing({ score, size = 140, strokeWidth = 10, label = 'SCORE' }) {
  const [animated, setAnimated] = useState(0);
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const color = getColor(score);

  useEffect(() => {
    let frame;
    let start = null;
    const duration = 1400;
    const animate = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setAnimated(Math.round(ease * score));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const offset = circ - (animated / 100) * circ;

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="#1e1e2a" strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.05s', filter: `drop-shadow(0 0 8px ${color}88)` }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{
          fontFamily: 'Clash Display', fontSize: size > 100 ? 34 : 22,
          fontWeight: 700, color,
          textShadow: `0 0 20px ${color}66`,
        }}>
          {animated}
        </span>
        <span style={{ fontSize: 10, color: '#6b6b8a', letterSpacing: '1.5px', marginTop: 2 }}>
          {label}
        </span>
      </div>
    </div>
  );
}
