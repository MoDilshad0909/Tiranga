import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Do I need to book an appointment before visiting?",
    answer: "While we do accept walk-in patients, we highly recommend booking an appointment to avoid long waiting times and ensure our specialists are available."
  },
  {
    question: "What should I bring for my first consultation?",
    answer: "Please bring any previous medical records, X-rays, MRI scans, and a list of current medications you are taking."
  },
  {
    question: "Do you offer physiotherapy at the clinic?",
    answer: "Yes, we have a fully equipped, state-of-the-art physiotherapy and rehabilitation center right within the clinic premises."
  },
  {
    question: "Are your treatments covered by health insurance?",
    answer: "We accept most major health insurance plans. Please contact our reception desk with your insurance details for confirmation."
  },
  {
    question: "How long does a typical physiotherapy session last?",
    answer: "A standard physiotherapy session usually lasts between 45 to 60 minutes, depending on your personalized treatment plan."
  }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-custom max-w-4xl">
        <SectionHeading 
          title="Frequently Asked Questions" 
          subtitle="Got Questions?" 
        />
        
        <div className="space-y-4 mt-8">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="border border-gray-200 rounded-2xl overflow-hidden bg-background"
            >
              <button
                onClick={() => toggleOpen(idx)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none"
              >
                <span className="font-semibold text-darkText text-lg pr-4">{faq.question}</span>
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  openIndex === idx ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-5 md:px-6 pb-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 mt-2 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
