import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "Ramesh Srivastava",
    role: "Knee Replacement Patient",
    content: "I had been suffering from severe knee pain for years. The team at Tiranga Ortho Care provided excellent treatment. I was walking without support within weeks. Highly recommended!",
    rating: 5
  },
  {
    name: "Sneha Gupta",
    role: "Physiotherapy Patient",
    content: "The physiotherapy department is exceptional. The therapists are very patient and skilled. My frozen shoulder is completely cured after 15 sessions. Thank you!",
    rating: 5
  },
  {
    name: "Vikas Yadav",
    role: "Sports Injury Recovery",
    content: "Got a sports injury during a cricket match. The quick diagnosis and targeted rehabilitation here got me back on the field faster than I expected. The facilities are top-notch.",
    rating: 5
  }
];

export const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-background relative">
      <div className="container-custom">
        <SectionHeading 
          title="Patient Success Stories" 
          subtitle="Testimonials" 
        />
        
        <div className="max-w-4xl mx-auto mt-12 relative">
          
          <div className="flex justify-center mb-8 gap-2">
             <button onClick={prev} className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors z-10">
               <ChevronLeft size={20} />
             </button>
             <button onClick={next} className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors z-10">
               <ChevronRight size={20} />
             </button>
          </div>

          <div className="relative overflow-hidden min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute w-full"
              >
                <div className="glass rounded-3xl p-8 md:p-12 text-center relative border border-white/40 shadow-xl">
                  <Quote className="absolute top-6 left-6 text-primary/10 rotate-180" size={60} />
                  <Quote className="absolute bottom-6 right-6 text-primary/10" size={60} />
                  
                  <div className="flex justify-center gap-1 mb-6 relative z-10">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="fill-accent text-accent" size={24} />
                    ))}
                  </div>
                  
                  <p className="text-xl md:text-2xl text-gray-700 italic mb-8 relative z-10 leading-relaxed font-medium">
                    "{testimonials[current].content}"
                  </p>
                  
                  <div className="relative z-10">
                    <h4 className="font-bold text-darkText text-lg">{testimonials[current].name}</h4>
                    <p className="text-sm text-gray-500 font-semibold">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === current ? 'w-8 bg-primary' : 'w-2 bg-gray-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
