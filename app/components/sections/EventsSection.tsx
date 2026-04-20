'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ExternalLink } from 'lucide-react';
import Button from '../ui/Button';

export const EventsSection = () => {
  const upcomingEvents = [
    {
      id: '1',
      date: '2025-04-15',
      venue: 'Neon Club Berlin',
      city: 'Berlin, Germany',
      time: '10:00 PM',
      status: 'onsale',
      image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=800&h=400&fit=crop',
    },
    {
      id: '2',
      date: '2025-04-22',
      venue: 'Electric Forest Festival',
      city: 'Michigan, USA',
      time: '11:30 PM',
      status: 'onsale',
      image: 'https://images.unsplash.com/photo-1533174072545-7f4b67789fe5?w=800&h=400&fit=crop',
    },
    {
      id: '3',
      date: '2025-05-10',
      venue: 'Ministry of Sound',
      city: 'London, UK',
      time: '9:00 PM',
      status: 'coming-soon',
      image: 'https://images.unsplash.com/photo-1574365738943-1d6705c5e697?w=800&h=400&fit=crop',
    },
  ];

  const pastEvents = [
    { id: '5', date: '2024-12-31', venue: 'New Year\'s Eve Spectacular', city: 'Dubai, UAE' },
    { id: '6', date: '2024-11-15', venue: 'Ultra Music Festival', city: 'Miami, USA' },
  ];

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'onsale':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'soldout':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'coming-soon':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'onsale': return 'On Sale';
      case 'soldout': return 'Sold Out';
      case 'coming-soon': return 'Coming Soon';
      default: return '';
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-purple-900/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold font-heading mb-4">
            <span className="gradient-text">UPCOMING SHOWS</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Catch me live at these events around the world
          </p>
        </motion.div>

        {/* Upcoming Events Grid */}
        <div className="grid gap-8 mb-16">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden hover:neon-glow-purple transition-all duration-300"
            >
              <div className="grid md:grid-cols-3 gap-0">
                {/* Event Image */}
                <div className="relative h-48 md:h-full">
                  <img
                    src={event.image}
                    alt={event.venue}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyles(event.status)}`}>
                      {getStatusText(event.status)}
                    </span>
                  </div>
                </div>

                {/* Event Details */}
                <div className="md:col-span-2 p-6 flex flex-col justify-center">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{event.venue}</h3>
                      <div className="flex items-center gap-2 text-gray-400 mb-2">
                        <MapPin size={18} />
                        <span>{event.city}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Calendar size={18} className="text-neon-cyan" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Clock size={18} className="text-neon-purple" />
                      <span>{event.time}</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="primary" size="lg">
                      Get Tickets
                      <ExternalLink size={18} className="ml-2" />
                    </Button>
                    
                    <Button variant="outline" size="lg">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-8">Past Performances</h2>
            
            <div className="grid gap-4">
              {pastEvents.map((event) => (
                <div
                  key={event.id}
                  className="glass rounded-xl p-6 opacity-60 hover:opacity-100 transition-opacity"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-400">{event.venue}</h3>
                      <p className="text-gray-500 text-sm mt-1">{event.city}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 font-mono">
                        {new Date(event.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                      <span className="text-xs text-gray-600 uppercase">Completed</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default EventsSection;
