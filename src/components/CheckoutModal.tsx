import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, CheckCircle, CreditCard, Truck, Calendar, Sparkles, ShoppingBag, ShieldCheck, Mail, Phone, MapPin, QrCode } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountAmount: number;
  promoApplied: string;
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  discountAmount,
  promoApplied,
  onClearCart,
}: CheckoutModalProps) {
  // states
  const [name, setName] = useState('');
  const [wa, setWa] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  
  // Couriers options
  const [selectedCourier, setSelectedCourier] = useState('jnt');
  const [selectedPayment, setSelectedPayment] = useState('qris');
  
  // Process State
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [orderId, setOrderId] = useState('');

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const isFreeEligible = subtotal >= 300000 || promoApplied === 'FREEONGKIR';

  // Shipping cost structure
  const getShippingCost = () => {
    if (isFreeEligible) return 0;
    switch (selectedCourier) {
      case 'gosend': return 35000;
      case 'jne': return 18000;
      case 'jnt': return 15000;
      case 'sicepat': return 12000;
      default: return 15000;
    }
  };

  const getCourierName = () => {
    switch (selectedCourier) {
      case 'gosend': return 'GoSend Instan (Sama-Sama Jakarta)';
      case 'jne': return 'JNE Regular';
      case 'jnt': return 'J&T Express';
      case 'sicepat': return 'SiCepat HALU';
      default: return 'J&T Express';
    }
  };

  const getDeliveryTime = () => {
    switch (selectedCourier) {
      case 'gosend': return 'Tiba dalam 2-3 jam setelah penyerahan kurir';
      case 'jne': return 'Estimasi tiba 25 - 26 Mei (2-3 Hari)';
      case 'jnt': return 'Estimasi tiba 25 - 26 Mei (2-3 Hari)';
      case 'sicepat': return 'Estimasi tiba 26 - 27 Mei (3-4 Hari)';
      default: return '2-3 hari kerja';
    }
  };

  const shippingCost = getShippingCost();
  const finalTotal = subtotal - discountAmount + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate real gateway latency
    setTimeout(() => {
      const generatedId = 'SAE-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setStep('success');
    }, 2800);
  };

  const handleFinish = () => {
    onClearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6" id="sae-checkout-modal-root">
      <div className="relative bg-white w-full max-w-4xl rounded-xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
        
        {/* Close control */}
        {step !== 'processing' && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-neutral-400 hover:text-neutral-900 p-1 rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* STEP 1: FORM VIEW */}
        {step === 'form' && (
          <>
            {/* Left Hand: Delivery details */}
            <form onSubmit={handleSubmit} className="w-full md:w-3/5 p-4 sm:p-6 overflow-y-auto space-y-6">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">Langkah Final</span>
                <h2 className="font-sans font-extrabold text-lg sm:text-xl text-neutral-900 tracking-tight">Formulir Pengiriman SAECLOTH</h2>
                <p className="text-xs text-neutral-500 mt-1">Lengkapi pengiriman & amankan pakaian lokasimu sekarang.</p>
              </div>

              {/* Contat Form inputs */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-wider text-neutral-700 font-bold border-b border-neutral-100 pb-1.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  1. Informasi Penerima
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono tracking-wide uppercase text-neutral-500 font-bold block mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      placeholder="Contoh: Faisal Wijaya"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-200 rounded text-neutral-800 focus:outline-none focus:border-amber-700"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono tracking-wide uppercase text-neutral-500 font-bold block mb-1">Nomor WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="Contoh: 081234567890"
                      value={wa}
                      onChange={(e) => setWa(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-200 rounded text-neutral-800 font-mono focus:outline-none focus:border-amber-700"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono tracking-wide uppercase text-neutral-500 font-bold block mb-1">Alamat Email</label>
                  <input
                    type="email"
                    placeholder="Contoh: faisal@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-neutral-200 rounded text-neutral-800 focus:outline-none focus:border-amber-700"
                    required
                  />
                </div>
              </div>

              {/* Delivery Address fields */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-wider text-neutral-700 font-bold border-b border-neutral-100 pb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-700" />
                  2. Alamat Rumah Paket
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-mono tracking-wide uppercase text-neutral-500 font-bold block mb-1">Alamat Jalan, Blok, & Nomor Rumah</label>
                    <textarea
                      placeholder="Contoh: Gang Kenanga No. 42B, RT 04 RW 02, Gandaria Selatan"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 text-xs border border-neutral-200 rounded text-neutral-800 focus:outline-none focus:border-amber-700 resize-none"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-mono tracking-wide uppercase text-neutral-500 font-bold block mb-1">Kota / Kabupaten & Kode Pos</label>
                    <input
                      type="text"
                      placeholder="Contoh: Jakarta Selatan, 12130"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-neutral-200 rounded text-neutral-800 focus:outline-none focus:border-amber-700"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Shipping logistics selector */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-wider text-neutral-700 font-bold border-b border-neutral-100 pb-1.5 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-neutral-800" />
                  3. Jasa Ekspedisi Kurir
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'jnt', name: 'J&T Express (Reguler)', price: 15000, time: '2-3 Hari Kerja' },
                    { id: 'jne', name: 'JNE Regular (Asuransi)', price: 18000, time: '2-3 Hari Kerja' },
                    { id: 'sicepat', name: 'SiCepat HALU (Hemat)', price: 12000, time: '3-4 Hari Kerja' },
                    { id: 'gosend', name: 'GoSend Instant (Jakarta)', price: 35000, time: 'Tiba 2-3 Jam' },
                  ].map((courier) => {
                    const priceVal = isFreeEligible ? 0 : courier.price;
                    return (
                      <label 
                        key={courier.id} 
                        className={`border rounded p-3 flex items-center justify-between cursor-pointer transition-all ${
                          selectedCourier === courier.id 
                            ? 'bg-amber-50/50 border-amber-800 ring-1 ring-amber-800' 
                            : 'bg-white border-neutral-250 hover:bg-neutral-50'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="courier"
                            value={courier.id}
                            checked={selectedCourier === courier.id}
                            onChange={() => setSelectedCourier(courier.id)}
                            className="mt-0.5 accent-amber-800"
                          />
                          <div>
                            <span className="text-xs font-bold text-neutral-900 block">{courier.name}</span>
                            <span className="text-[10px] text-neutral-400 font-mono italic block">{courier.time}</span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-neutral-800 bg-neutral-100 rounded px-1.5 py-0.5">
                          {priceVal === 0 ? 'GRATIS' : formatRupiah(priceVal)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Payment selector */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase font-mono tracking-wider text-neutral-700 font-bold border-b border-neutral-100 pb-1.5 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-neutral-800" />
                  4. Metode Pembayaran Instan
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'qris', name: 'QRIS Gopay/OVO', desc: 'Instan & Tanpa Manual konfirmasi' },
                    { id: 'bca_va', name: localStorage.getItem('sae_bank_name') || 'BCA Virtual Account', desc: 'Konfirmasi otomatis 24 jam' },
                    { id: 'cod', name: 'COD (Bayar di Tempat)', desc: 'Tambahan biaya COD Rp 5.000' }
                  ].map((pay) => (
                    <label 
                      key={pay.id} 
                      className={`border rounded-lg p-3 flex flex-col justify-between cursor-pointer transition-all text-left ${
                        selectedPayment === pay.id 
                          ? 'bg-neutral-50 border-neutral-900 ring-1 ring-neutral-900' 
                          : 'bg-white border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="payment"
                          value={pay.id}
                          checked={selectedPayment === pay.id}
                          onChange={() => setSelectedPayment(pay.id)}
                          className="accent-neutral-950"
                        />
                        <span className="text-xs font-bold text-neutral-900">{pay.name}</span>
                      </div>
                      <span className="text-[10px] text-neutral-400 block mt-1 leading-snug">{pay.desc}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Master place order button */}
              <div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-lg bg-neutral-950 hover:bg-amber-900 text-white font-bold uppercase tracking-widest text-xs shadow-lg transition-transform focus:outline-none cursor-pointer active:scale-95"
                >
                  Bayar & Selesaikan Transaksi ({formatRupiah(finalTotal)})
                </button>
                <p className="text-[10px] text-neutral-400 text-center mt-2.5">
                  🔒 Data Anda terlindungi. Invoice lengkap akan dikirimkan langsung ke nomor WhatsApp Anda.
                </p>
              </div>
            </form>

            {/* Right Hand: Order Summary column */}
            <div className="w-full md:w-2/5 bg-neutral-50 p-4 sm:p-6 overflow-y-auto border-l border-neutral-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xs uppercase font-mono tracking-widest text-neutral-400 font-bold mb-4 pb-2 border-b border-neutral-200">Rincian Belanja</h3>
                
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center justify-between text-xs border-b border-neutral-100 pb-2.5 last:border-none">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-12 rounded bg-white overflow-hidden border border-neutral-200 flex-shrink-0">
                          <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <span className="font-bold text-neutral-900 block leading-tight line-clamp-1">{item.product.name}</span>
                          <span className="text-[10px] text-neutral-500 font-mono block">Size: {item.selectedSize} &bull; Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-mono text-neutral-700">{formatRupiah(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200 space-y-4">
                {/* Visual checkout summary table calculation */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-neutral-500">
                    <span>Subtotal Produk</span>
                    <span className="font-mono">{formatRupiah(subtotal)}</span>
                  </div>
                  
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-800 font-semibold">
                      <span>Voucher Potongan</span>
                      <span className="font-mono">-{formatRupiah(discountAmount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-neutral-500">
                    <span>Ongkos Kirim ({getCourierName()})</span>
                    <span className="font-mono">{shippingCost === 0 ? 'Rp 0' : formatRupiah(shippingCost)}</span>
                  </div>

                  {selectedPayment === 'cod' && (
                    <div className="flex justify-between text-neutral-500">
                      <span>Proses COD handling fee</span>
                      <span className="font-mono">{formatRupiah(5000)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-neutral-900 font-extrabold text-sm pt-2.5 border-t border-neutral-200">
                    <span>Grand Total Bayar</span>
                    <span className="font-mono">{formatRupiah(finalTotal + (selectedPayment === 'cod' ? 5000 : 0))}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-neutral-100 p-3.5 space-y-2 border border-neutral-150 text-[11px] text-neutral-600 leading-relaxed">
                  <div className="flex items-center gap-1 text-neutral-800 font-bold uppercase font-mono tracking-wide">
                    <Calendar className="w-3.5 h-3.5 text-amber-700" />
                    Prediksi Kedatangan
                  </div>
                  <p>{getDeliveryTime()}</p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* STEP 2: GATEWAY PROCESSING VIEW */}
        {step === 'processing' && (
          <div className="w-full text-center py-20 px-6 sm:px-12 flex flex-col items-center justify-center space-y-6">
            <div className="w-16 h-16 border-4 border-amber-800 border-t-transparent rounded-full animate-spin" />
            <div>
              <h3 className="font-sans font-extrabold text-lg text-neutral-900 uppercase tracking-widest animate-pulse">Menghubungkan Ke Payment Gateway</h3>
              <p className="text-xs text-neutral-500 mt-2 max-w-sm">Mohon tidak menutup halaman ini. Sae-System sedang mengkonfirmasi asuransi logistik dan menerbitkan nomor invoice Anda...</p>
            </div>
            
            <div className="text-[11px] bg-neutral-100 py-1.5 px-4 rounded-full font-mono text-neutral-500">
              [Simulasi Mode: {getCourierName()} &bull; {selectedPayment.toUpperCase()}]
            </div>
          </div>
        )}

        {/* STEP 3: ORDER SUCCESS VIEW WITH MOCK RECEIPT AND QRIS QR CODE MOCK */}
        {step === 'success' && (
          <div className="w-full flex flex-col md:flex-row max-h-[85vh]">
            {/* Left side: Confirmation summary details */}
            <div className="w-full md:w-3/5 p-6 sm:p-10 overflow-y-auto space-y-6 text-center md:text-left">
              <div className="flex flex-col items-center md:items-start gap-3">
                <CheckCircle className="w-12 h-12 text-emerald-600 animate-bounce" />
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-emerald-800 bg-emerald-50 py-1 px-3.5 rounded">Order Diterima!</span>
                  <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-neutral-900 tracking-tight mt-1.5">Terima Kasih Atas Pembelian Anda</h2>
                  <p className="text-xs text-neutral-500 font-serif italic mt-1 font-semibold text-neutral-700">"Semoga harimu semakin SAE!"</p>
                </div>
              </div>

              {/* Order Specific Receipt table */}
              <div className="border border-neutral-150 rounded-lg p-4 bg-white space-y-2.5 text-xs text-neutral-600">
                <div className="flex justify-between border-b border-neutral-100 pb-2 font-mono text-neutral-800 font-bold">
                  <span>Nomor Invoice:</span>
                  <span className="text-amber-800">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span>Penerima:</span>
                  <span className="font-semibold text-neutral-900">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span>No WhatsApp:</span>
                  <span className="font-semibold text-neutral-900">{wa}</span>
                </div>
                <div className="flex justify-between">
                  <span>Alamat Pengiriman:</span>
                  <span className="font-semibold text-neutral-900 text-right max-w-[200px] leading-snug">{address}, {city}</span>
                </div>
                <div className="flex justify-between">
                  <span>Metode Pengiriman:</span>
                  <span className="font-semibold text-neutral-900">{getCourierName()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Metode Bayar:</span>
                  <span className="font-semibold text-neutral-900 uppercase">{selectedPayment}</span>
                </div>

                <div className="flex justify-between border-t border-neutral-100 pt-3.5 font-bold text-neutral-950 text-sm">
                  <span>Total yang di-Debet:</span>
                  <span className="font-mono text-amber-800">{formatRupiah(finalTotal + (selectedPayment === 'cod' ? 5000 : 0))}</span>
                </div>
              </div>

              <div>
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  *Rincian bukti invoice belanja telah dikirim via WhatsApp otomatis ke <strong className="text-neutral-700 font-mono">{wa}</strong>. Silakan tanyakan styling panduan pakaian baru Anda ke Sae-Stylist AI kami kapan saja!
                </p>
              </div>

              <button
                onClick={handleFinish}
                className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-850 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-lg transition-transform cursor-pointer shadow active:scale-95 text-center block"
              >
                Kembali Ke Galeri Toko
              </button>
            </div>

            {/* Right side: Pay QR code or receipt confirmation */}
            <div className="w-full md:w-2/5 bg-neutral-900 text-neutral-200 p-6 sm:p-10 flex flex-col items-center justify-center text-center">
              {selectedPayment === 'qris' ? (
                <div className="space-y-6">
                  <div className="flex flex-col items-center bg-white p-4 rounded-lg border border-neutral-150 inline-block shadow-lg mx-auto">
                    <QrCode className="w-36 h-36 text-neutral-900 stroke-[1.2]" />
                    <span className="text-[9px] font-mono tracking-widest font-extrabold uppercase text-neutral-500 mt-2 block">[SIMULATED QRIS CODE]</span>
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-xs text-neutral-100 uppercase tracking-widest">PINDAI UNTUK PEMBAYARAN</h3>
                    <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed max-w-xs mx-auto">Scan QRIS di atas dengan aplikasi dompet digitalmu (Gopay, OVO, ShopeePay, Dana, LinkAja, atau m-Banking) untuk meresmikan paket pengiriman.</p>
                  </div>
                </div>
              ) : selectedPayment === 'bca_va' ? (
                <div className="space-y-4 text-left w-full">
                  <span className="text-[10px] font-mono uppercase bg-neutral-800 text-amber-500 px-2 py-1 rounded block w-max font-bold">
                    {localStorage.getItem('sae_bank_name') || 'Virtual Account BCA'}
                  </span>
                  <div>
                    <span className="text-xs text-neutral-400 block">Nomor Rekening VA / Transfer:</span>
                    <span className="text-lg font-mono font-bold text-white tracking-widest block select-all">
                      {localStorage.getItem('sae_bank_number') || '88022 081234567890'}
                    </span>
                    <span className="text-[10px] text-neutral-400 block mt-0.5">
                      A/N: <strong className="text-white">{localStorage.getItem('sae_bank_holder') || 'SAE CLOTHING INDONESIA'}</strong>
                    </span>
                    <span className="text-[10px] text-neutral-500 block mt-1">Maksimal transfer: 24 jam sebelum kadaluarsa</span>
                  </div>
                  <div className="border-t border-neutral-800 pt-4 space-y-1.5 text-xs">
                    <p className="text-neutral-300 font-bold">Panduan Pembayaran:</p>
                    <ol className="list-decimal list-inside space-y-1 text-neutral-400 text-[11px]">
                      <li>Masuk ke m-Banking atau ATM Bank Anda.</li>
                      <li>Pilih menu Transfer Virtual Account / Transfer Rekening.</li>
                      <li>Masukkan nomor rekening di atas.</li>
                      <li>Pastikan nominal tagihan sesuai, ketik PIN, lalu selesai.</li>
                    </ol>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center text-amber-500 border border-neutral-700">
                    🚚
                  </div>
                  <h3 className="font-sans font-bold text-xs text-neutral-100 uppercase tracking-widest">METODE COD TERPILIH</h3>
                  <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">Persiapkan uang tunai sebesar <strong className="text-neutral-100 font-mono">{formatRupiah(finalTotal + 5000)}</strong> untuk dibayarkan langsung ke kurir {getCourierName()} saat paket mendarat di alamat rumahmu.</p>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
