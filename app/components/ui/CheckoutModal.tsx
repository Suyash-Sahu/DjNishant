'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Lock, Mail, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';
import { useCartStore } from '@/lib/cart';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal = ({ isOpen, onClose }: CheckoutModalProps) => {
  const { items, total, clearCart } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    country: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');

    // Simulate payment processing
    setTimeout(() => {
      setStep('success');
      clearCart();
      
      // Close modal after 3 seconds
      setTimeout(() => {
        onClose();
        setStep('form');
        setFormData({ email: '', firstName: '', lastName: '', country: '' });
      }, 3000);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="glass-strong rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              {/* Header */}
              <div className="sticky top-0 flex items-center justify-between p-6 border-b border-white/10 bg-black/50 backdrop-blur-xl z-10">
                <h2 className="text-2xl font-bold font-heading text-white uppercase tracking-widest">
                  Checkout
                </h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Close checkout"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {step === 'form' && (
                  <form onSubmit={handleSubmit}>
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Form Section */}
                      <div className="lg:col-span-2 space-y-6">
                        {/* Contact Information */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Mail size={18} className="text-neon-cyan" />
                            Contact Information
                          </h3>
                          <div>
                            <label className="block text-sm text-gray-400 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan"
                              placeholder="your@email.com"
                            />
                            <p className="mt-2 text-xs text-gray-500">
                              Download links will be sent to this email
                            </p>
                          </div>
                        </div>

                        {/* Personal Information */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white">Personal Information</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm text-gray-400 mb-2">
                                First Name *
                              </label>
                              <input
                                type="text"
                                required
                                value={formData.firstName}
                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-400 mb-2">
                                Last Name *
                              </label>
                              <input
                                type="text"
                                required
                                value={formData.lastName}
                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm text-gray-400 mb-2">
                              Country
                            </label>
                            <select
                              value={formData.country}
                              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan"
                            >
                              <option value="">Select Country</option>
                              <option value="US">United States</option>
                              <option value="UK">United Kingdom</option>
                              <option value="IN">India</option>
                              <option value="CA">Canada</option>
                              <option value="AU">Australia</option>
                            </select>
                          </div>
                        </div>

                        {/* Payment */}
                        <div className="space-y-4">
                          <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <CreditCard size={18} className="text-neon-cyan" />
                            Payment Details
                          </h3>
                          <div className="bg-gradient-to-r from-neon-purple/10 to-neon-cyan/10 border border-neon-purple/20 rounded-lg p-4">
                            <p className="text-sm text-gray-300 mb-2">
                              🔒 Secure payment powered by Stripe & Razorpay
                            </p>
                            <p className="text-xs text-gray-400">
                              We accept all major credit cards, debit cards, UPI, and digital wallets.
                            </p>
                          </div>
                          
                          <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-bold py-4 rounded-full hover:shadow-lg hover:neon-glow-purple transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isLoading ? 'Processing...' : `Pay $${total().toFixed(2)}`}
                          </button>
                        </div>
                      </div>

                      {/* Order Summary */}
                      <div>
                        <div className="glass rounded-2xl p-6 sticky top-24">
                          <h3 className="text-lg font-bold text-white mb-4">Order Summary</h3>
                          
                          <div className="space-y-3 mb-4">
                            {items.map((item) => (
                              <div key={item.id} className="flex justify-between items-start">
                                <div className="flex-1">
                                  <p className="text-white font-semibold text-sm">{item.title}</p>
                                  <p className="text-gray-400 text-xs capitalize">{item.licenseType} License</p>
                                </div>
                                <span className="text-neon-cyan font-bold text-sm">${item.price}</span>
                              </div>
                            ))}
                          </div>

                          <div className="border-t border-white/10 pt-4 space-y-2">
                            <div className="flex justify-between text-gray-400">
                              <span>Subtotal</span>
                              <span>${total().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                              <span>Tax</span>
                              <span>$0.00</span>
                            </div>
                            <div className="flex justify-between text-white text-lg font-bold pt-2 border-t border-white/10">
                              <span>Total</span>
                              <span className="text-neon-cyan">${total().toFixed(2)}</span>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                            <Lock size={14} />
                            <span>Secure SSL Encryption</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                )}

                {step === 'processing' && (
                  <div className="text-center py-20">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan flex items-center justify-center neon-glow-purple"
                    >
                      <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-2">Processing Payment...</h3>
                    <p className="text-gray-400">Please wait while we process your transaction</p>
                  </div>
                )}

                {step === 'success' && (
                  <div className="text-center py-20">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center neon-glow-purple"
                    >
                      <CheckCircle size={48} className="text-white" />
                    </motion.div>
                    <h3 className="text-3xl font-bold text-white mb-2">Payment Successful!</h3>
                    <p className="text-gray-300 mb-4">
                      Thank you for your purchase. Check your email for download links.
                    </p>
                    <p className="text-sm text-gray-400">Closing in a moment...</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
