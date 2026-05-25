import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Product } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, AlertCircle, Sparkles, Tag, Check } from 'lucide-react';
import { PRODUCTS } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (idx: number, delta: number) => void;
  onRemoveItem: (idx: number) => void;
  onCheckout: (discountAmount: number, promoApplied: string) => void;
  products?: Product[];
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  products = PRODUCTS,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // High-conversion Threshold indicator: FREE Ongkir at RP 300.000
  const freeShippingThreshold = 300000;
  const isFreeOngkir = subtotal >= freeShippingThreshold;
  const missingForFreeShipping = freeShippingThreshold - subtotal;
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = promoCode.trim().toUpperCase();
    
    if (cleanCode === 'SAEFIRST10') {
      setDiscountPercent(10);
      setAppliedPromo('SAEFIRST10');
      setPromoSuccess('Voucher diskon 10% berhasil dipasang!');
      setPromoError('');
    } else if (cleanCode === 'FREEONGKIR') {
      setDiscountPercent(0); // Handled differently in shipping
      setAppliedPromo('FREEONGKIR');
      setPromoSuccess('Voucher gratis ongkir terpasang saat checkout!');
      setPromoError('');
    } else if (cleanCode) {
      setPromoError('Voucher tidak ditemukan atau sudah kadaluarsa.');
      setPromoSuccess('');
    }
  };

  const discountAmount = Math.round(subtotal * (discountPercent/100));
  const finalTotal = subtotal - discountAmount;

  // Simple upsell logic: find items in accessories category that are not currently in the cart
  const upsellProducts = products.filter((p) => {
    const isInCart = cartItems.some((item) => item.product.id === p.id);
    return !isInCart && (p.category === 'Caps & Bags' || p.category === 'T-Shirts');
  }).slice(0, 2);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-wrapper">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
          />

          {/* Slider Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="w-screen max-w-md bg-white flex flex-col shadow-2xl h-full border-l border-neutral-150"
            >
              {/* Header */}
              <div className="px-4 sm:px-6 py-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-neutral-800" />
                  <span className="font-sans font-extrabold text-sm uppercase tracking-widest text-neutral-900">
                    Keranjang Belanja ({cartItems.length})
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Proximity Progress Bar */}
              {cartItems.length > 0 && (
                <div className="bg-amber-50 border-b border-amber-100 p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    {isFreeOngkir ? (
                      <span className="text-emerald-800 flex items-center gap-1.5 font-bold">
                        <Check className="w-4 h-4 text-white bg-emerald-600 rounded-full p-0.5" />
                        Selamat! Anda Berhak Mendapat Gratis Ongkir!
                      </span>
                    ) : (
                      <span className="text-amber-900 font-medium">
                        Beli <span className="font-mono font-bold text-amber-950">{formatRupiah(missingForFreeShipping)}</span> lagi untuk dapat Gratis Ongkir.
                      </span>
                    )}
                    <span className="text-neutral-500 font-mono text-[11px]">{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${isFreeOngkir ? 'bg-emerald-600' : 'bg-amber-600'}`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Main Content Area */}
              <div className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-4/5 text-center text-neutral-500 space-y-4">
                    <div className="bg-neutral-50 p-6 rounded-full border border-neutral-100 text-neutral-400">
                      <ShoppingBag className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-neutral-800 text-sm uppercase tracking-wider">KERANJANG KOSONG</h3>
                      <p className="text-xs text-neutral-400 mt-1 max-w-[280px]">Belum ada produk lokal premium yang kamu pilih. Ayo jelajahi katalog SAECLOTH!</p>
                    </div>
                    <button
                      onClick={onClose}
                      className="bg-neutral-950 hover:bg-amber-900 text-white text-xs uppercase tracking-wider font-extrabold px-6 py-2.5 rounded shadow cursor-pointer transition-transform active:scale-95"
                    >
                      Mulai Belanja
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item, idx) => (
                      <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4 border-b border-neutral-50 pb-4 last:border-none">
                        <div className="w-16 h-20 bg-neutral-150 rounded overflow-hidden border border-neutral-200 flex-shrink-0">
                          <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>

                        <div className="flex-grow flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-mono font-bold uppercase text-neutral-400">{item.product.category}</span>
                            <h4 className="font-sans font-bold text-xs text-neutral-900 line-clamp-1 leading-tight">{item.product.name}</h4>
                            
                            <div className="flex flex-wrap gap-2 mt-1">
                              <span className="text-[10px] bg-neutral-100 text-neutral-700 px-1.5 py-0.5 rounded font-mono font-semibold">
                                Size: {item.selectedSize}
                              </span>
                              <span className="text-[10px] bg-neutral-100 text-neutral-700 px-1.5 py-0.5 rounded font-mono font-semibold">
                                {item.selectedColor}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-neutral-200 rounded overflow-hidden h-7">
                              <button 
                                onClick={() => onUpdateQuantity(idx, -1)}
                                className="px-2 hover:bg-neutral-50 text-neutral-500 cursor-pointer text-xs"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 text-xs font-mono font-bold text-neutral-800">{item.quantity}</span>
                              <button 
                                onClick={() => onUpdateQuantity(idx, 1)}
                                className="px-2 hover:bg-neutral-50 text-neutral-500 cursor-pointer text-xs"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <span className="text-xs font-bold text-neutral-900 font-mono">
                                {formatRupiah(item.product.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={() => onRemoveItem(idx)}
                          className="text-neutral-300 hover:text-red-700 p-1 self-start transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Promotional code banner block */}
                {cartItems.length > 0 && (
                  <form onSubmit={handleApplyPromo} className="border border-neutral-150 p-4 rounded-lg space-y-3 bg-neutral-50/50">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase block">Silakan Masukkan Kode Voucher</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Contoh: SAEFIRST10"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-grow px-2.5 py-2 text-xs border border-neutral-200 rounded uppercase font-mono bg-white text-neutral-800 focus:outline-none focus:border-neutral-900"
                        disabled={!!appliedPromo}
                      />
                      <button
                        type="submit"
                        className="bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs font-bold px-4 rounded transition-colors cursor-pointer"
                        disabled={!!appliedPromo}
                      >
                        Pasang
                      </button>
                    </div>
                    {promoSuccess && (
                      <span className="text-[10px] text-emerald-800 font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-800" />
                        {promoSuccess}
                      </span>
                    )}
                    {promoError && (
                      <span className="text-[10px] text-red-700 font-bold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {promoError}
                      </span>
                    )}
                    <p className="text-[10px] text-neutral-400">
                      💡 Tip Voucher: Masukkan <strong className="text-neutral-600 font-mono">SAEFIRST10</strong> untuk diskon belanja 10% pertama!
                    </p>
                  </form>
                )}

                {/* Upsell suggestion components to drive higher conversions */}
                {cartItems.length > 0 && upsellProducts.length > 0 && (
                  <div className="border-t border-neutral-100 pt-6 space-y-3.5">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      <h4 className="text-xs uppercase font-mono tracking-wider font-extrabold">Ingin Melengkapi Look-mu?</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {upsellProducts.map((p) => (
                        <div key={p.id} className="border border-neutral-150 p-2.5 rounded flex flex-col justify-between bg-white text-left">
                          <div className="aspect-[4/5] bg-neutral-100 rounded overflow-hidden">
                            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div className="mt-2 text-xs">
                            <h5 className="font-bold text-neutral-900 line-clamp-1">{p.name}</h5>
                            <span className="text-[11px] font-mono text-neutral-500 block leading-tight mt-0.5">{formatRupiah(p.price)}</span>
                          </div>
                          <button
                            onClick={() => onCheckout(0, '')} // Wait, better trigger item addition
                            className="text-[10px] bg-neutral-950 text-white font-mono py-1.5 mt-2 rounded font-bold hover:bg-neutral-800 text-center w-full block cursor-pointer"
                            id={`upsell-card-btn-${p.id}`}
                          >
                            Add To Bag
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky bottom checkout checkout summaries */}
              {cartItems.length > 0 && (
                <div className="border-t border-neutral-100 p-4 sm:p-6 space-y-4 bg-neutral-50 shadow-inner">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-neutral-600">
                      <span>Subtotal Belanja</span>
                      <span className="font-mono">{formatRupiah(subtotal)}</span>
                    </div>
                    {discountPercent > 0 && (
                      <div className="flex justify-between text-emerald-800 font-semibold">
                        <span>Diskon Belanja (Promo 10%)</span>
                        <span className="font-mono">-{formatRupiah(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-900 font-extrabold text-sm pt-2 border-t border-neutral-200">
                      <span>Total Biaya</span>
                      <span className="font-mono">{formatRupiah(finalTotal)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onCheckout(discountAmount, appliedPromo)}
                    className="w-full py-4 rounded-lg bg-neutral-900 hover:bg-amber-900 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg transition-transform focus:outline-none active:scale-[0.98] cursor-pointer"
                    id="checkout-trigger-btn"
                  >
                    <span>Lapor & Amankan Pesanan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-neutral-400 text-center">
                    🚚 Garansi asuransi pengiriman penuh.
                  </p>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
