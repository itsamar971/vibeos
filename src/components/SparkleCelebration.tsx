import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  velocity: number;
  size: number;
  color: string;
  shape: 'circle' | 'star' | 'square';
}

interface SparkleCelebrationProps {
  triggerId: number; // Incrementing this ID triggers a new burst of sparkles
}

export default function SparkleCelebration({ triggerId }: SparkleCelebrationProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (triggerId === 0) return;

    const colors = [
      '#CCFF00', // Neon Lime
      '#00FFCC', // Cyber Teal
      '#10B981', // Emerald Green
      '#8B5CF6', // Neon Violet
      '#FF007F', // Neon Rose
      '#FFFFFF', // Pure White
    ];

    const shapes: ('circle' | 'star' | 'square')[] = ['circle', 'star', 'square'];

    // Generate 50 high-quality particles radiating from the center area
    const newParticles: Particle[] = Array.from({ length: 50 }).map((_, i) => {
      // Radiate outwards in all directions
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 15 + 8; // Burst speed
      const size = Math.random() * 8 + 4;

      return {
        id: Date.now() + i + Math.random(),
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.45,
        angle,
        velocity,
        size,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      };
    });

    setParticles(prev => [...prev, ...newParticles]);

    // Clean up after 1.8 seconds to free memory
    const timer = setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id < Date.now() - 3000));
    }, 1800);

    return () => clearTimeout(timer);
  }, [triggerId]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map(p => {
          const radian = p.angle;
          // Calculate the parabolic trajectory path (gravity pulls down on targetY)
          const targetX = Math.cos(radian) * p.velocity * 30;
          const targetY = Math.sin(radian) * p.velocity * 30 + 150; 

          return (
            <motion.div
              key={p.id}
              initial={{ 
                x: p.x, 
                y: p.y, 
                scale: 0, 
                opacity: 1,
                rotate: 0 
              }}
              animate={{ 
                x: p.x + targetX, 
                y: p.y + targetY, 
                scale: [1, 1.3, 0], 
                opacity: [1, 0.9, 0],
                rotate: Math.random() * 720 - 360
              }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: Math.random() * 0.8 + 0.8, 
                ease: [0.1, 0.8, 0.3, 1] 
              }}
              style={{
                position: 'absolute',
                width: p.size,
                height: p.size,
                backgroundColor: p.shape === 'star' ? 'transparent' : p.color,
                borderRadius: p.shape === 'circle' ? '50%' : '2px',
                boxShadow: `0 0 10px ${p.color}`,
              }}
            >
              {p.shape === 'star' && (
                <svg viewBox="0 0 24 24" className="w-full h-full fill-current" style={{ color: p.color }}>
                  <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.87 1.4-8.168L.132 9.21l8.2-1.192z" />
                </svg>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
