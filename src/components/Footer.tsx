import React, { useState } from 'react';
import { Mail, Phone, ShieldCheck, Truck, RotateCcw, Award, Instagram, Music, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0D1117] text-[#8B949E] pt-16 pb-8 border-t border-[#30363D]" id="sae-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Trust Badges - Conversion boosters! */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-[#30363D] text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-[#161B22] border border-[#30363D] rounded-sm text-indigo-400">
              <Truck className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="font-mono font-bold text-xs text-[#F0F6FC] uppercase tracking-wider">Free Ongkir Se-Indonesia</h4>
              <p className="text-[11px] text-[#8B949E] mt-1 leading-relaxed">Dapatkan gratis pengiriman instan/ekspedisi bebas khawatir untuk pembelian di atas Rp 300.000.</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-[#161B22] border border-[#30363D] rounded-sm text-indigo-400">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-mono font-bold text-xs text-[#F0F6FC] uppercase tracking-wider">Garansi Tukar Ukuran (7 Hari)</h4>
              <p className="text-[11px] text-[#8B949E] mt-1 leading-relaxed">Ukuran kurang pas? Garansi retur dan penukaran size tanpa ribet maksimal 7 hari setelah paket tiba.</p>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-[#161B22] border border-[#30363D] rounded-sm text-indigo-400">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-mono font-bold text-xs text-[#F0F6FC] uppercase tracking-wider">100% Produk Lokal Otentik</h4>
              <p className="text-[11px] text-[#8B949E] mt-1 leading-relaxed">Diproduksi terbatas dengan bahan-bahan premium standar ekspor oleh pengrajin konveksi lokal terbaik.</p>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="border-b border-[#30363D] pb-12 mb-12 flex flex-col lg:flex-row items-center justify-between gap-8 bg-[#161B22]/40 p-6 sm:p-8 rounded-sm border border-[#30363D]/60" id="newsletter-section">
          <div className="space-y-2 max-w-lg">
            <span className="text-[10px] tracking-widest font-mono text-indigo-400 font-bold uppercase block">
              STAY IN THE LOOP // NEWSLETTER
            </span>
            <h4 className="font-sans font-extrabold text-[#F0F6FC] text-base uppercase tracking-wider">
              DAPATKAN DISKON 10% UNTUK DROP PERTAMA
            </h4>
            <p className="text-xs text-[#8B949E] leading-relaxed">
              Daftar newsletter kami untuk mendapatkan kabar eksklusif rilis drop terbatas, update editorial lookbook, dan akses pre-order VIP.
            </p>
          </div>
          
          <div className="w-full lg:w-auto min-w-[300px] sm:min-w-[400px]">
            {isSubscribed ? (
              <div className="bg-[#161B22] border border-emerald-500/30 text-[#8B949E] p-4 rounded-sm flex items-start gap-3 animate-fadeIn shadow-lg shadow-emerald-950/10" id="newsletter-success-msg">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h5 className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-wider">SUBSCRIBED // THANK YOU</h5>
                  <p className="text-[11px] text-[#8B949E] leading-relaxed">
                    Terima kasih telah berlangganan! Kode diskon <strong className="text-[#F0F6FC] font-mono select-all bg-[#0B0E14] px-1.5 py-0.5 border border-[#30363D] rounded-xs">SAEWELCOME10</strong> telah diaktifkan untuk pesanan pertama Anda.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full" id="newsletter-form">
                <div className="relative flex-grow">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B949E]/50" />
                  <input
                    type="email"
                    required
                    id="newsletter-email-input"
                    placeholder="Masukkan alamat email Anda..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-[#30363D] rounded-sm text-xs bg-[#0B0E14] text-[#F0F6FC] placeholder:text-[#8B949E]/40 focus:outline-none focus:border-indigo-500 font-mono transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  id="newsletter-submit-btn"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-mono font-bold px-5 py-2.5 rounded-sm transition-all duration-200 uppercase tracking-wider shrink-0 focus:outline-none active:scale-95 cursor-pointer"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Brand Information and Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 text-white rounded-xs px-2.5 py-0.5 text-xs font-bold tracking-widest font-mono">
                Δ
              </div>
              <span className="font-sans font-extrabold text-sm tracking-widest text-[#F0F6FC] uppercase">
                SAECLOTH // UNIT
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#8B949E]">
              SAECLOTH adalah brand casual & street apparel lokal independen yang berfokus pada kualitas bahan heavyweight, siluet timeless, dan kenyamanan pemakaian sehari-hari dengan cita rasa estetik tinggi.
            </p>
            <div className="flex gap-4 pt-2">
              <span className="text-[10px] bg-[#161B22] text-indigo-400 border border-[#30363D] px-2 py-0.5 rounded-sm font-mono font-bold">#LocalPride</span>
              <span className="text-[10px] bg-[#161B22] text-[#8B949E] border border-[#30363D] px-2 py-0.5 rounded-sm font-mono font-bold">#StaySae</span>
            </div>

            {/* Social Media Section: Ikuti SAECLOTH */}
            <div className="space-y-2 pt-4 border-t border-[#30363D]/40" id="ikuti-saecloth-section">
              <h5 className="font-mono font-bold text-[10px] uppercase tracking-widest text-[#F0F6FC]">
                IKUTI SAECLOTH
              </h5>
              <div className="flex items-center gap-2">
                <a 
                  href="https://instagram.com/saecloth" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-1.5 bg-[#161B22] border border-[#30363D] rounded-sm text-[#8B949E] hover:text-indigo-400 hover:border-indigo-500/50 transition-all duration-150"
                  aria-label="Instagram"
                  id="footer-social-instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://tiktok.com/@saecloth" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-1.5 bg-[#161B22] border border-[#30363D] rounded-sm text-[#8B949E] hover:text-indigo-400 hover:border-indigo-500/50 transition-all duration-150"
                  aria-label="TikTok"
                  id="footer-social-tiktok"
                  title="TikTok"
                >
                  <Music className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://twitter.com/saecloth" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-1.5 bg-[#161B22] border border-[#30363D] rounded-sm text-[#8B949E] hover:text-indigo-400 hover:border-indigo-500/50 transition-all duration-150"
                  aria-label="Twitter"
                  id="footer-social-twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h5 className="font-mono font-bold text-[10px] uppercase tracking-widest text-[#F0F6FC] mb-4 pb-2 border-b border-[#30363D]">
              CUSTOMER CARE
            </h5>
            <ul className="space-y-2 text-xs text-[#8B949E]">
              <li><button className="hover:text-indigo-400 cursor-pointer">Cara Pengukuran (Size Guide)</button></li>
              <li><button className="hover:text-indigo-400 cursor-pointer">Kebijakan Pengembalian</button></li>
              <li><button className="hover:text-indigo-400 cursor-pointer">Pertanyaan Umum (FAQs)</button></li>
              <li><button className="hover:text-indigo-400 cursor-pointer">Lacak Pengiriman Anda</button></li>
              <li><button className="hover:text-indigo-400 cursor-pointer">Program Loyalty SAE-Points</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-mono font-bold text-[10px] uppercase tracking-widest text-[#F0F6FC] mb-4 pb-2 border-b border-[#30363D]">
              CONTACT SUPPORT
            </h5>
            <div className="space-y-3 text-xs text-[#8B949E]">
              <div className="flex items-center gap-2.5 font-mono">
                <Phone className="w-3.5 h-3.5 text-[#8B949E] flex-shrink-0" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono">
                <Mail className="w-3.5 h-3.5 text-[#8B949E] flex-shrink-0" />
                <span>support@saecloth.com</span>
              </div>
              <div className="bg-indigo-500/5 border border-indigo-500/20 p-3 rounded-xs text-[#8B949E] text-[11px] leading-relaxed">
                💡 Tanyakan ukuran pasmu langsung ke digital stylist kami dengan menekan tombol <strong className="text-indigo-400">AI Sae-Stylist</strong> di pojok kanan atas!
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Courier Partners */}
        <div className="border-t border-[#30363D] pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 justify-center md:justify-start">
            <span className="text-[11px] font-mono text-[#8B949E] uppercase tracking-wider">Metode Pembayaran:</span>
            <div className="flex flex-wrap gap-2">
              {['BCA VA', 'Gopay', 'OVO', 'QRIS Mandiri', 'Kartu Kredit'].map((pay) => (
                <span key={pay} className="text-[10px] bg-[#161B22] text-[#8B949E] font-semibold px-2.5 py-1 rounded-sm border border-[#30363D]">
                  {pay}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 justify-center md:justify-start">
            <span className="text-[11px] font-mono text-[#8B949E] uppercase tracking-wider">Kurir Logistik:</span>
            <div className="flex flex-wrap gap-2">
              {['J&T Express', 'JNE Reg', 'SiCepat', 'GoSend Instan'].map((courier) => (
                <span key={courier} className="text-[10px] bg-[#161B22] text-[#8B949E] font-semibold px-2.5 py-1 rounded-sm border border-[#30363D]">
                  {courier}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-[#30363D] pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[11px] text-[#8B949E] font-mono">
            &copy; {currentYear} SAECLOTH Studio. Hak Cipta Dilindungi. Diproduksi Bangga di Indonesia.
          </p>
          <div className="flex gap-4 text-[10px] text-[#8B949E] font-mono">
            <button className="hover:underline">Privacy Policy</button>
            <span>&bull;</span>
            <button className="hover:underline">Terms of Service</button>
            <span>&bull;</span>
            <button className="hover:underline">Sitemap</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
