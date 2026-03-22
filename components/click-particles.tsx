"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface ClickParticlesProps {
  trigger: boolean;
  x: number;
  y: number;
  onComplete?: () => void;
}

export function ClickParticles({ trigger, x, y, onComplete }: ClickParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger) {
      const newParticles: Particle[] = Array.from({ length: 12 }, (_, i) => ({
        id: Date.now() + i,
        x: x,
        y: y,
        color: ["#0d9488", "#14b8a6", "#5eead4", "#2dd4bf"][Math.floor(Math.random() * 4)],
      }));
      setParticles(newParticles);

      const timer = setTimeout(() => {
        setParticles([]);
        onComplete?.();
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [trigger, x, y, onComplete]);

  return (
    <AnimatePresence>
      {particles.map((particle, i) => {
        const angle = (i / particles.length) * Math.PI * 2;
        const distance = 60 + Math.random() * 40;
        return (
          <motion.div
            key={particle.id}
            className="fixed pointer-events-none z-50 w-2 h-2 rounded-full"
            style={{
              backgroundColor: particle.color,
              left: particle.x,
              top: particle.y,
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              scale: [0, 1.5, 0],
              opacity: [1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        );
      })}
    </AnimatePresence>
  );
}

export function useClickParticles() {
  const [particleState, setParticleState] = useState({
    trigger: false,
    x: 0,
    y: 0,
  });

  const triggerParticles = (e: React.MouseEvent) => {
    setParticleState({
      trigger: true,
      x: e.clientX,
      y: e.clientY,
    });
  };

  const resetParticles = () => {
    setParticleState((prev) => ({ ...prev, trigger: false }));
  };

  return {
    particleState,
    triggerParticles,
    resetParticles,
  };
}
