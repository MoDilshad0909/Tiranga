import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';

const conditions = [
  "Joint Pain", "Back Pain", "Neck Pain", "Shoulder Pain", 
  "Knee Pain", "Hip Pain", "Arthritis", "Fracture Care", 
  "Sports Injury", "Spine Care", "Frozen Shoulder", 
  "Sciatica", "Slip Disc", "Posture Issues", "Nerve Pain"
];

export const ConditionsWeTreat = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <SectionHeading 
          title="Conditions We Treat" 
          subtitle="Comprehensive Care" 
        />
        
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8">
          {conditions.map((condition, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="px-5 py-3 bg-white rounded-full border border-gray-200 shadow-sm hover:shadow-md hover:border-primary/30 hover:bg-primary/5 cursor-default transition-all text-gray-700 font-medium text-sm md:text-base hover:text-primary"
            >
              {condition}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
