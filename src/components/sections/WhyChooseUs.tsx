import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Shield, Clock, Heart, Award, ThumbsUp, HeartPulse } from 'lucide-react';

const reasons = [
  {
    icon: <Award className="text-white" size={24} />,
    title: "Experienced Care",
    desc: "Highly qualified specialists with years of proven expertise."
  },
  {
    icon: <Heart className="text-white" size={24} />,
    title: "Personalized Approach",
    desc: "Treatment plans tailored specifically to your unique needs."
  },
  {
    icon: <Clock className="text-white" size={24} />,
    title: "Fast Recovery",
    desc: "Advanced protocols designed to accelerate your healing process."
  },
  {
    icon: <Shield className="text-white" size={24} />,
    title: "Modern Equipment",
    desc: "Utilizing the latest technology for accurate diagnosis."
  },
  {
    icon: <ThumbsUp className="text-white" size={24} />,
    title: "Affordable Treatment",
    desc: "Premium healthcare services that are accessible and cost-effective."
  },
  {
    icon: <HeartPulse className="text-white" size={24} />,
    title: "Compassionate Staff",
    desc: "A friendly and supportive team dedicated to your comfort."
  }
];

export const WhyChooseUs = () => {
  return (
    <section id="why-us" className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeading 
          title="Why Choose Tiranga Ortho Care" 
          subtitle="Our Advantages" 
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex gap-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors group"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <div>
                <h4 className="text-xl font-bold text-darkText mb-2">{reason.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
