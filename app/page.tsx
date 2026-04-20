'use client';

import React, { useRef, useState } from 'react';
import Navbar from './components/ui/Navbar';
import Footer from './components/ui/Footer';
import GlobalPlayer from './components/ui/Player';
import CartPanel from './components/store/CartPanel';
import CheckoutModal from './components/ui/CheckoutModal';
import HeroSection from './components/sections/HeroSection';
import FeaturedTracks from './components/sections/FeaturedTracks';
import StatsSection from './components/sections/StatsSection';
import AboutHero from './components/sections/AboutHero';
import BeatStore from './components/sections/BeatStore';
import EventsSection from './components/sections/EventsSection';
import ContactForm from './components/sections/ContactForm';
import { getFeaturedTracks, getAllTracks } from '@/lib/data';

export default function Home() {
  const featuredTracks = getFeaturedTracks();
  const allTracks = getAllTracks();
  
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const musicRef = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={scrollToSection} />
      
      <main className="flex-1">
        {/* Home Section */}
        <section id="home" ref={homeRef}>
          <HeroSection 
            onListenClick={() => scrollToSection('music')}
            onBuyBeatsClick={() => scrollToSection('music')}
          />
          <FeaturedTracks tracks={featuredTracks} />
          <StatsSection />
        </section>

        {/* About Section */}
        <section id="about" ref={aboutRef}>
          <AboutHero />
        </section>

        {/* Music/Beat Store Section */}
        <section id="music" ref={musicRef}>
          <BeatStore allTracks={allTracks} />
        </section>

        {/* Events Section */}
        <section id="events" ref={eventsRef}>
          <EventsSection />
        </section>

        {/* Contact Section */}
        <section id="contact" ref={contactRef}>
          <ContactForm />
        </section>
      </main>

      <Footer onNavigate={scrollToSection} />
      <GlobalPlayer />
      <CartPanel />
      <CheckoutModal isOpen={false} onClose={() => {}} />
    </div>
  );
}
