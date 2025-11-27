import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  type: 'snow' | 'heart';
  left: number;
  duration: number;
  delay: number;
  size: number;
}

const Background: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate static particles on mount to avoid re-render jitters
    const newParticles: Particle[] = [];
    const count = 50; // Number of particles

    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        type: Math.random() > 0.7 ? 'heart' : 'snow', // 30% hearts, 70% snow
        left: Math.random() * 100, // percentage
        duration: Math.random() * 5 + 5, // 5-10s
        delay: Math.random() * 5, // 0-5s delay
        size: Math.random() * 1 + 0.5, // 0.5 - 1.5 rem
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900 to-green-900 opacity-90"></div>
      
      {/* Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute top-[-10%]"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}rem`,
            animation: `fall ${p.duration}s linear infinite`,
            animationDelay: `-${p.delay}s`,
            opacity: 0.7,
            color: p.type === 'heart' ? '#ff9999' : '#ffffff',
            textShadow: '0 0 5px rgba(255,255,255,0.5)'
          }}
        >
          {p.type === 'snow' ? '❄' : '❤'}
        </div>
      ))}

      {/* CSS Keyframes injected here for the specific fall animation */}
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) translateX(-10px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(110vh) translateX(10px) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* Snow Ground Effect */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-white blur-xl opacity-30 rounded-t-[50%] transform scale-x-150 translate-y-4"></div>
    </div>
  );
};

export default Background;