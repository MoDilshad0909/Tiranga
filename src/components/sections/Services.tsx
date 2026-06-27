import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { 
  Bone, 
  Activity, 
  Dumbbell, 
  PersonStanding, 
  Stethoscope, 
  Brain
} from 'lucide-react';

const servicesList = [
  {
    title: "Bone & Joint Care",
    description: "Expert diagnosis and treatment for arthritis, osteoporosis, and all types of joint pain to restore function.",
    icon: <Bone size={32} />
  },
  {
    title: "Fracture Management",
    description: "Advanced conservative and surgical management of fractures ensuring proper alignment and fast healing.",
    icon: <Activity size={32} />
  },
  {
    title: "Advanced Physiotherapy",
    description: "Tailored rehabilitation programs utilizing modern techniques and equipment for optimal recovery.",
    icon: <Dumbbell size={32} />
  },
  {
    title: "Spine & Posture Care",
    description: "Specialized care for back pain, slip disc, sciatica, and postural corrections.",
    icon: <PersonStanding size={32} />
  },
  {
    title: "Sports Injury Rehab",
    description: "Targeted therapies to get athletes back to their peak performance safely and quickly.",
    icon: <Stethoscope size={32} />
  },
  {
    title: "Neuro Rehabilitation",
    description: "Comprehensive care for patients recovering from stroke, nerve injuries, and neurological conditions.",
    icon: <Brain size={32} />
  }
];

export const Services = () => {
  return (
    <section id="services" className="section-padding bg-background relative">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-primary/5 -skew-y-3 origin-top-left"></div>
      
      <div className="container-custom relative z-10">
        <SectionHeading 
          title="Our Premium Services" 
          subtitle="What We Offer" 
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesList.map((service, idx) => (
            <GlassCard key={idx} delay={idx * 0.1} className="bg-white hover:bg-gradient-to-br hover:from-white hover:to-blue-50/50 group">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-darkText mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
