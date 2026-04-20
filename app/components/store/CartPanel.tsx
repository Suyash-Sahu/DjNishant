'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import Button from '../ui/Button';
import CheckoutModal from '../ui/CheckoutModal';
import { useCartStore, CartItem } from '@/lib/cart';

export const CartPanel = () => {
  const { items, isOpen, closeCart, removeItem, total } = useCartStore();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isOpen) return null;

  const handleProceedToCheckout = () => {
    closeCart();
    setIsCheckoutOpen(true);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
        onClick={closeCart}
      />

      {/* Panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
        className="fixed right-0 top-0 bottom-0 w-full max-w-md glass-strong z-50 overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-2xl font-bold font-heading text-white uppercase tracking-widest">
            Your Cart ({items.length})
          </h2>
          <button
            onClick={closeCart}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg mb-4">Your cart is empty</p>
              <Button onClick={closeCart} variant="outline">
                Browse Beats
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-xl p-4 flex gap-4"
              >
                <Image
                  src={item.coverArt}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold truncate">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{item.artist}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="px-2 py-1 bg-neon-cyan/20 text-neon-cyan text-xs rounded-full capitalize">
                      {item.licenseType} License
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <span className="text-neon-cyan font-bold text-lg">
                    ${item.price}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-400 hover:text-neon-pink transition-colors text-sm"
                  >
                    Remove
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-2xl font-bold text-neon-cyan">
                ${total().toFixed(2)}
              </span>
            </div>
            <Button
              className="w-full"
              size="lg"
              onClick={handleProceedToCheckout}
            >
              Proceed to Checkout
            </Button>
          </div>
        )}
      </motion.div>
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </>
  );
};

export default CartPanel;
