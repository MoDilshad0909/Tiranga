import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Activity } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="medical-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0v40M0 20h40" stroke="#0057B8" strokeWidth="2" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#medical-pattern)" />
        </svg>
      </div>

      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl z-0"></div>
      
      <div className="container-custom mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              <Star size={16} className="text-accent fill-accent" />
              <span>4.9 ★ (200+ Reviews) Top Orthopedic Clinic in Lucknow</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-darkText leading-tight mb-6">
              Expert <span className="text-primary">Orthopedic</span> & <span className="text-secondary">Physiotherapy</span> Care
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
              Providing advanced bone, joint, spine, and rehabilitation treatment with compassionate care for a pain-free life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                icon={<ArrowRight size={20} />}
                onClick={() => document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Appointment
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.location.href = 'tel:+917905672776'}
              >
                Call Now: +91 79056 72776
              </Button>
            </div>
          </motion.div>

          {/* Image & Floating Elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-md mx-auto lg:max-w-none"
          >
            {/* Main Image */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              {/* Using a placeholder high-quality doctor image from Unsplash for now */}
              <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1000&auto=format&fit=crop" 
                alt="Orthopedic Specialist" 
                className="w-full h-auto object-cover object-top aspect-[3/4]"
              />
            </div>

            {/* Floating Badge 1: Rating */}
            <motion.div 
              className="absolute top-10 -left-10 md:-left-16 z-20 glass rounded-xl p-4 flex items-center gap-3 animate-floating"
              style={{ animationDelay: '0s' }}
            >
              <div className="bg-white p-2 rounded-full text-accent shadow-md">
                <Star size={24} className="fill-accent" />
              </div>
              <div>
                <p className="font-bold text-darkText text-lg leading-none">4.9/5</p>
                <p className="text-xs text-gray-500 font-medium">Google Reviews</p>
              </div>
            </motion.div>

            {/* Floating Badge 2: Specialization */}
            <motion.div 
              className="absolute bottom-20 -right-5 md:-right-12 z-20 glass rounded-xl p-4 flex items-center gap-3 animate-floating"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="bg-primary p-2 rounded-full text-white shadow-md">
                <Activity size={24} />
              </div>
              <div>
                <p className="font-bold text-darkText leading-none">Advanced</p>
                <p className="text-xs text-gray-500 font-medium">Fracture Care</p>
              </div>
            </motion.div>

            {/* Floating Badge 3: Trust */}
            <motion.div 
              className="absolute top-1/2 -left-12 md:-left-20 z-20 glass rounded-xl p-4 flex items-center gap-3 animate-floating"
              style={{ animationDelay: '0.7s' }}
            >
              <div className="bg-secondary p-2 rounded-full text-white shadow-md">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="font-bold text-darkText leading-none">Trusted</p>
                <p className="text-xs text-gray-500 font-medium">By 5000+ Patients</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
