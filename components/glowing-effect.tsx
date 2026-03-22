"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowingEffectProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlowingEffect({ 
  children, 
  className,
  glowColor = "hsl(var(--primary))"
}: GlowingEffectProps) {
  return (
    <motion.div
      className={cn("relative", className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        className="absolute inset-0 rounded-lg opacity-0"
        style={{
          background: `radial-gradient(circle at center, ${glowColor}40, transparent 70%)`,
          filter: "blur(20px)",
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      {children}
    </motion.div>
  );
}
