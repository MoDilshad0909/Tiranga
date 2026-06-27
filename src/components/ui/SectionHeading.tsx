import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  centered = true,
  className 
}) => {
  return (
    <div className={cn("mb-12 md:mb-16", centered ? "text-center" : "text-left", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        {subtitle && (
          <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 text-secondary font-semibold text-sm tracking-wider uppercase mb-4">
            {subtitle}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-darkText mb-6 leading-tight">
          {title}
        </h2>
        <div className={cn("h-1.5 w-20 bg-accent rounded-full", centered ? "mx-auto" : "")}></div>
      </motion.div>
    </div>
  );
};
