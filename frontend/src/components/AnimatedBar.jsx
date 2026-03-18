import React, { useEffect, useRef, useState } from 'react';

function getGradient(score) {
  if (score >= 75) return 'linear-gradient(90deg, #6dfacd, #00d68f)';
  if (score >= 50) return 'linear-gradient(90deg, #ffb347, #ff8c00)';
  return 'linear-gradient(90deg, #fa6d8e, #e84393)';
}

export default function AnimatedBar({ score, height = 6, delay = 0 }) {
  const [width, setWidth] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const timer = setTimeout(() => setWidth(score), delay);
    return () => clearTimeout(timer);
  }, [score, delay]);

  return (
    <div ref={ref} style={{
      flex: 1, height, background: '#1e1e2a', borderRadius: height,
      overflow: 'hidden',
    }}>
      <div style={{
        height: '100%', borderRadius: height,
        width: `${width}%`,
        background: getGradient(score),
        transition: 'width 1s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: score >= 75 ? '0 0 8px rgba(109,250,205,0.4)' :
                   score >= 50 ? '0 0 8px rgba(255,179,71,0.4)' : '0 0 8px rgba(250,109,142,0.4)',
      }}/>
    </div>
  );
}
