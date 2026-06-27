import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-custom">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Contact Us" 
        />
        
        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-darkText mb-6">Clinic Information</h3>
            
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-darkText text-lg mb-1">Location</h4>
                <p className="text-gray-600 leading-relaxed">
                  Near Shram Bihar Nagar, Mawaiyya,<br />
                  Garhi Kanaura, Lucknow,<br />
                  Uttar Pradesh – 226004
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-darkText text-lg mb-1">Phone</h4>
                <p className="text-gray-600 leading-relaxed">
                  <a href="tel:+917905672776" className="hover:text-primary transition-colors">+91 79056 72776</a>
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-darkText text-lg mb-1">Email</h4>
                <p className="text-gray-600 leading-relaxed">
                  <a href="mailto:info@tirangaortho.com" className="hover:text-primary transition-colors">info@tirangaortho.com</a>
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-1">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-darkText text-lg mb-1">Working Hours</h4>
                <p className="text-gray-600 leading-relaxed">
                  Monday - Sunday: 10:00 AM – 7:00 PM
                </p>
              </div>
            </div>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-lg h-[400px] lg:h-auto border border-gray-200">
            {/* Google Map Embedded */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14234.34139931341!2d80.92534571714951!3d26.837890457635293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd0a5146c9c1%3A0x6b0931db9c1ccf6a!2sMawaiya%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};
