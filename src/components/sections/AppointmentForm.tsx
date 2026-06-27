import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { CalendarDays, Clock, User, Phone, Mail, FileText } from 'lucide-react';

export const AppointmentForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="appointment" className="section-padding bg-primary relative overflow-hidden text-white">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3"></div>
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-accent font-semibold text-sm tracking-wider uppercase mb-4">
                Book Online
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-white">
                Schedule Your Visit Today
              </h2>
              <p className="text-white/80 text-lg">
                Don't let pain hold you back. Book a consultation with our orthopedic specialists and start your journey to recovery.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-white/70 text-sm font-semibold">Emergency Call</p>
                  <a href="tel:+917905672776" className="text-xl font-bold text-white hover:text-accent transition-colors">+91 79056 72776</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Clock className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-white/70 text-sm font-semibold">Working Hours</p>
                  <p className="text-xl font-bold text-white">10:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-2xl relative">
              <h3 className="text-2xl font-bold text-darkText mb-6">Appointment Form</h3>
              
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input required type="text" placeholder="Your Name" className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-darkText" />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input required type="tel" placeholder="Phone Number" className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-darkText" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input type="email" placeholder="Email Address (Optional)" className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-darkText" />
                  </div>
                  <div className="relative">
                    <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input required type="date" className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-darkText" />
                  </div>
                </div>

                <div className="relative">
                  <select required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-darkText appearance-none">
                    <option value="">Select Treatment Type</option>
                    <option value="consultation">General Consultation</option>
                    <option value="physiotherapy">Physiotherapy</option>
                    <option value="joint-pain">Joint Pain / Arthritis</option>
                    <option value="fracture">Fracture Care</option>
                    <option value="spine">Spine / Back Pain</option>
                    <option value="sports">Sports Injury</option>
                  </select>
                </div>

                <div className="relative">
                  <FileText className="absolute left-4 top-4 text-gray-400" size={20} />
                  <textarea rows={3} placeholder="Tell us about your problem (Optional)" className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-darkText resize-none"></textarea>
                </div>
                
                <Button fullWidth type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Booking...' : 'Confirm Appointment'}
                </Button>
                
                {isSuccess && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-600 text-center font-medium mt-4"
                  >
                    Your request has been sent successfully! We will call you soon.
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
