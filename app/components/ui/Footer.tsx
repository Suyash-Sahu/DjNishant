'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Camera, Video, Cloud, Disc } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const Footer = ({ onNavigate }: FooterProps) => {
  const socialLinks = [
    { icon: Camera, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Video, href: 'https://youtube.com', label: 'YouTube' },
    { icon: Cloud, href: 'https://soundcloud.com', label: 'SoundCloud' },
    { icon: Disc, href: 'https://spotify.com', label: 'Spotify' },
  ];

  const handleNavigation = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="glass-strong mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold font-heading mb-4">
              <span className="gradient-text">NEON NIGHT</span>
              <span className="text-white ml-2">STUDIO</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Where music meets the cosmos. Professional DJ and music producer
              creating electronic soundscapes that move souls.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavigation('music')}
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-sm cursor-pointer"
                >
                  Beat Store
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('events')}
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-sm cursor-pointer"
                >
                  Events & Gigs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('about')}
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-sm cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigation('contact')}
                  className="text-gray-400 hover:text-neon-cyan transition-colors text-sm cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 uppercase tracking-widest">
              Follow Me
            </h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-neon-cyan transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} NEON NIGHT STUDIO. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
