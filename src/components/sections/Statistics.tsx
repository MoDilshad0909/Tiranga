import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const StatItem = ({ end, suffix, label }: { end: number, suffix: string, label: string }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="text-center p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
      <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">
        {count}{suffix}
      </div>
      <div className="text-primary-light font-medium text-lg">{label}</div>
    </div>
  );
};

export const Statistics = () => {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="stat-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="#ffffff" strokeWidth="2" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stat-pattern)" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          <StatItem end={5000} suffix="+" label="Patients Treated" />
          <StatItem end={10} suffix="+" label="Years Experience" />
          <StatItem end={4500} suffix="+" label="Happy Families" />
          <StatItem end={200} suffix="+" label="Positive Reviews" />
        </div>
      </div>
    </section>
  );
};
