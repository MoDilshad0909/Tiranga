import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Calendar, Search, ClipboardList, Activity, Smile } from 'lucide-react';

const steps = [
  {
    icon: <Calendar size={24} />,
    title: "Book Appointment",
    desc: "Schedule a visit easily online or via call."
  },
  {
    icon: <Search size={24} />,
    title: "Consultation",
    desc: "Thorough check-up and history taking."
  },
  {
    icon: <ClipboardList size={24} />,
    title: "Diagnosis",
    desc: "Accurate assessment using modern tools."
  },
  {
    icon: <Activity size={24} />,
    title: "Treatment",
    desc: "Personalized care and therapy plan."
  },
  {
    icon: <Smile size={24} />,
    title: "Recovery",
    desc: "Follow-ups to ensure complete healing."
  }
];

export const TreatmentProcess = () => {
  return (
    <section className="section-padding bg-darkText text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="container-custom relative z-10">
        <div className="mb-12 md:mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-accent font-semibold text-sm tracking-wider uppercase mb-4">
              Patient Journey
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Our Treatment Process
            </h2>
            <div className="h-1.5 w-20 bg-accent rounded-full mx-auto"></div>
          </motion.div>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-white/20 -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative text-center group"
              >
                {/* Node */}
                <div className="w-20 h-20 mx-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-accent mb-6 relative z-10 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300 group-hover:-translate-y-2 shadow-xl">
                  {step.icon}
                  {/* Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent text-darkText font-bold flex items-center justify-center text-sm border-2 border-darkText">
                    {idx + 1}
                  </div>
                </div>
                
                <h4 className="text-lg font-bold mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
