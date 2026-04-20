'use client';

import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Music, Users, Mic2, Award } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
}

const StatItem = ({ icon, value, label, suffix = '' }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const incrementTime = duration / end;

      const timer = setInterval(() => {
        start += Math.ceil(value / 100);
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(start);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center p-6 glass rounded-2xl"
    >
      <div className="flex justify-center mb-4 text-neon-cyan">
        {icon}
      </div>
      <motion.div
        className="text-4xl sm:text-5xl font-bold font-heading text-white mb-2"
      >
        {count}{suffix}
      </motion.div>
      <p className="text-gray-400 uppercase tracking-widest text-sm">
        {label}
      </p>
    </motion.div>
  );
};

export const StatsSection = () => {
  const stats = [
    {
      icon: <Music size={40} />,
      value: 500,
      label: 'Tracks Produced',
      suffix: '+',
    },
    {
      icon: <Users size={40} />,
      value: 50000,
      label: 'Streams Worldwide',
      suffix: '+',
    },
    {
      icon: <Mic2 size={40} />,
      value: 200,
      label: 'Live Gigs',
      suffix: '+',
    },
    {
      icon: <Award size={40} />,
      value: 12,
      label: 'Years Active',
      suffix: '',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
