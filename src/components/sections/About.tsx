import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { CheckCircle2 } from 'lucide-react';

export const About = () => {
  const highlights = [
    "State-of-the-art diagnostic facilities",
    "Comprehensive physiotherapy center",
    "Personalized treatment plans",
    "Post-surgery rehabilitation"
  ];

  return (
    <section id="about" className="section-padding bg-white relative">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop" 
                alt="Clinic Interior" 
                className="w-full h-full object-cover aspect-square md:aspect-[4/3] lg:aspect-square"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass p-5 rounded-xl border border-white/30">
                  <h3 className="text-xl font-bold text-white mb-2">Tiranga Ortho Care</h3>
                  <p className="text-white/90 text-sm">Dedicated to restoring your mobility and improving your quality of life since inception.</p>
                </div>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <SectionHeading 
              title="Restoring Mobility, Enhancing Lives" 
              subtitle="About Our Clinic" 
              centered={false}
            />
            
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              At <strong>Tiranga Ortho Care Center</strong>, we believe that everyone deserves to live a life free from pain. Located in the heart of Lucknow, our clinic is a premier destination for comprehensive orthopedic, spinal, and physiotherapeutic care.
            </p>
            
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Our multidisciplinary approach ensures that you receive the most effective and personalized treatment plan, whether you're recovering from a sports injury, managing a chronic joint condition, or in need of neuro-rehabilitation.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="text-secondary shrink-0 mt-1" size={20} />
                  <span className="font-medium text-darkText">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex gap-8 items-center p-6 bg-background rounded-2xl border border-gray-100">
              <div>
                <h4 className="text-3xl font-extrabold text-primary mb-1">10+</h4>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Years Exp.</p>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <h4 className="text-3xl font-extrabold text-secondary mb-1">5K+</h4>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Happy Patients</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
