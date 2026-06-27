import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className,
  hoverEffect = true,
  delay = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={hoverEffect ? { y: -10, scale: 1.02 } : {}}
      className={cn(
        "glass rounded-2xl p-6 sm:p-8 transition-shadow duration-300",
        hoverEffect && "hover:shadow-glass-hover",
        className
      )}
    >
      {children}
    </motion.div>
  );
};
