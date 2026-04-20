'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Music, Award, Mic2, Headphones } from 'lucide-react';

interface AboutHeroProps {
  id?: string;
}

export const AboutHero = ({ id }: AboutHeroProps) => {
  const timeline = [
    { year: '2012', event: 'Started producing music in bedroom studio' },
    { year: '2014', event: 'First track released on SoundCloud - 10K plays in first week' },
    { year: '2016', event: 'Signed first record deal with Neon Records' },
    { year: '2018', event: 'Debut album "Digital Dreams" reached #5 Electronic Charts' },
    { year: '2019', event: 'First international tour - 15 cities across Europe' },
    { year: '2021', event: 'Collaboration with Grammy-winning artist' },
    { year: '2023', event: 'Launched NEON NIGHT STUDIO - independent label' },
    { year: '2024', event: '50M+ streams worldwide across all platforms' },
  ];

  const genres = [
    'Progressive House', 'Deep House', 'Trance', 'Techno', 
    'Synthwave', 'Electronic', 'Ambient'
  ];

  const equipment = [
    { name: 'Ableton Live 11', category: 'DAW' },
    { name: 'Native Instruments Komplete', category: 'Plugins' },
    { name: 'Serum by Xfer Records', category: 'Synth' },
    { name: 'Yamaha HS8 Monitors', category: 'Studio' },
    { name: 'Pioneer DJ Setup', category: 'Live' },
    { name: 'Moog Sub 37', category: 'Hardware Synth' },
  ];

  return (
    <section id={id} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl sm:text-6xl font-bold font-heading mb-4">
            <span className="gradient-text">ABOUT ME</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            The story behind the music
          </p>
        </motion.div>

        {/* Bio Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Avatar/Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full filter blur-[64px] opacity-30" />
            <div className="relative w-80 h-80 mx-auto rounded-full overflow-hidden border-4 border-white/10 neon-glow-purple">
              <Image
                src="https://images.unsplash.com/photo-1571266028243-3716f02d2b2e?w=800&h=800&fit=crop"
                alt="DJ Neon Night"
                width={800}
                height={800}
                className="object-cover w-full h-full"
              />
            </div>
            
            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 -right-4 glass-strong rounded-2xl p-4"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-cyan">12+</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">Years Active</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white">
              Hi, I'm <span className="gradient-text">DJ Neon Night</span>
            </h2>
            
            <p className="text-gray-300 leading-relaxed">
              For over a decade, I've been crafting electronic soundscapes that bridge the gap 
              between underground clubs and mainstage festivals. My journey began in a small 
              bedroom studio with nothing but a laptop and an insatiable hunger to create.
            </p>
            
            <p className="text-gray-300 leading-relaxed">
              Today, my music has accumulated over 50 million streams worldwide, played at 
              renowned venues from Berlin to Tokyo, and featured in major festival lineups. 
              But the passion remains the same: to create music that moves people, both on 
              the dancefloor and in their hearts.
            </p>

            <p className="text-gray-300 leading-relaxed">
              When I'm not in the studio, you'll find me behind the decks, collaborating with 
              fellow artists, or pushing the boundaries of what electronic music can be.
            </p>

            {/* Genre Tags */}
            <div className="pt-4">
              <h3 className="text-white font-semibold mb-3">Musical Styles</h3>
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-4 py-2 bg-neon-purple/20 text-neon-purple rounded-full text-sm font-medium"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold font-heading text-center mb-12">
            <span className="gradient-text">CAREER TIMELINE</span>
          </h2>

          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-purple to-neon-cyan" />

            {/* Timeline Items */}
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="glass rounded-xl p-4 inline-block">
                      <div className="text-2xl font-bold text-neon-cyan mb-1">{item.year}</div>
                      <div className="text-gray-300">{item.event}</div>
                    </div>
                  </div>
                  
                  {/* Dot */}
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan neon-glow-purple z-10" />
                  
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Equipment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold font-heading text-center mb-12">
            <span className="gradient-text">STUDIO GEAR</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {equipment.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-xl p-4 text-center hover:neon-glow-purple transition-all duration-300"
              >
                <div className="text-3xl mb-2">
                  🎹
                </div>
                <div className="text-white font-semibold text-sm mb-1">{item.name}</div>
                <div className="text-gray-400 text-xs">{item.category}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
