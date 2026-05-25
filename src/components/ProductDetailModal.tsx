import React, { useState } from 'react';
import { Product, Review } from '../types';
import { X, Star, Check, Truck, ShieldAlert, ArrowRight, MessageSquare, AlertTriangle, Play, HelpCircle } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] ?? '');
  
  // Sae-Sizer Calculator States
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [calculatedSize, setCalculatedSize] = useState<string>('');
  const [fitStyle, setFitStyle] = useState<'standard' | 'oversized'>('standard');

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  const handleCalculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (isNaN(h) || isNaN(w)) return;

    let size = 'M';
    if (h < 165 && w < 60) {
      size = 'S';
    } else if (h >= 165 && h <= 175 && w >= 60 && w <= 72) {
      size = 'M';
    } else if (h > 175 && h <= 182 && w > 72 && w <= 82) {
      size = 'L';
    } else {
      size = 'XL';
    }

    // Apply fit adjustment
    if (fitStyle === 'oversized' && product.sizes.includes('XL')) {
      if (size === 'S' && product.sizes.includes('M')) size = 'M';
      else if (size === 'M' && product.sizes.includes('L')) size = 'L';
      else if (size === 'L' && product.sizes.includes('XL')) size = 'XL';
    }

    // fallback in case size is not supported
    if (!product.sizes.includes(size)) {
      size = product.sizes[0] ?? 'M';
    }

    setCalculatedSize(size);
    setSelectedSize(size); // Auto-select size for friction free conversion!
  };

  const handleAdd = () => {
    if (!selectedSize) {
      alert('Silakan pilih ukuran terlebih dahulu!');
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
    onClose();
  };

  // Pre-calculate sizing measurements for guide
  const getSizeMeasurements = (sizeStr: string) => {
    switch (sizeStr) {
      case 'S': return { chest: '52 cm', length: '70 cm', sleeve: '22 cm' };
      case 'M': return { chest: '55 cm', length: '72 cm', sleeve: '23 cm' };
      case 'L': return { chest: '58 cm', length: '75 cm', sleeve: '24 cm' };
      case 'XL': return { chest: '61 cm', length: '78 cm', sleeve: '25 cm' };
      default: return { chest: '55 cm', length: '72 cm', sleeve: '23 cm' };
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn" id="sae-pdp-modal">
      <div className="relative bg-white w-full max-w-5xl rounded-xl shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh] md:max-h-[85vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-neutral-900/10 hover:bg-neutral-900/20 text-neutral-800 hover:text-neutral-950 p-2 rounded-full backdrop-blur-sm transition-colors cursor-pointer"
          id="close-pdp-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Column 1: Image Gallery */}
        <div className="w-full md:w-1/2 bg-neutral-50 p-4 sm:p-6 flex flex-col justify-between overflow-y-auto border-r border-neutral-100">
          <div className="relative aspect-[4/5] bg-white rounded-lg overflow-hidden border border-neutral-150">
            <img
              src={product.images[activeImgIndex]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
              referrerPolicy="no-referrer"
              id="pdp-active-img"
            />
          </div>

          {/* Thumbnails indicators list */}
          <div className="flex gap-2.5 mt-4 justify-center">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIndex(idx)}
                className={`w-16 h-20 rounded border-2 overflow-hidden bg-white transition-all cursor-pointer ${
                  activeImgIndex === idx ? 'border-amber-700 opacity-100 scale-105' : 'border-neutral-200 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>

          <div className="mt-6 bg-neutral-100/50 rounded-lg p-3 text-xs text-neutral-600 space-y-1.5 border border-neutral-200/55">
            <div className="flex items-center gap-1.5 font-bold text-neutral-800">
              <Truck className="w-3.5 h-3.5 text-amber-700" />
              Estimasi Pengiriman Kilat
            </div>
            <p>Order sekarang, dikirim maksimal besok sore.</p>
            <p className="text-[11px] text-neutral-500 font-mono">Bodetabek: 1 hari | Kota Lain: 2-3 hari kerja.</p>
          </div>
        </div>

        {/* Column 2: Information, Size Estimator & Add-to-cart */}
        <div className="w-full md:w-1/2 p-4 sm:p-6 overflow-y-auto flex flex-col space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] tracking-widest font-mono uppercase bg-neutral-100 text-neutral-600 py-1 px-2.5 rounded font-bold">
                {product.category}
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 py-1 px-2.5 rounded">
                Gratis Ongkir Eligible
              </span>
            </div>
            <h1 className="font-sans font-extrabold text-xl sm:text-2xl text-neutral-900 tracking-tight leading-tight">
              {product.name}
            </h1>
            
            {/* Reviews social counts */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-neutral-200'}`} />
                ))}
              </div>
              <span className="text-xs font-bold text-neutral-600 font-mono">
                {product.rating} &bull; {product.reviewsCount} Ulasan Pembeli
              </span>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="bg-neutral-50 p-4 rounded-lg flex items-center justify-between border border-neutral-150">
            <div>
              <span className="text-sm text-neutral-500 block text-xs">Harga Spesial</span>
              <span className="text-xl font-mono font-bold text-neutral-900">
                {formatRupiah(product.price)}
              </span>
            </div>
            {product.compareAtPrice && (
              <div className="text-right">
                <span className="text-xs text-neutral-400 block line-through font-mono">
                  {formatRupiah(product.compareAtPrice)}
                </span>
                <span className="text-[11px] bg-red-100 text-red-800 font-mono font-bold px-1.5 py-0.5 rounded">
                  Hemat {formatRupiah(product.compareAtPrice - product.price)}
                </span>
              </div>
            )}
          </div>

          {/* Product description description */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase font-mono tracking-widest text-neutral-400 font-bold">DESKRIPSI PRODUK:</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Detailed Bullet Specifics */}
          <div className="space-y-2 bg-neutral-100/30 p-3 rounded-lg border border-neutral-150">
            <h3 className="text-xs uppercase font-mono tracking-wider text-neutral-700 font-bold">Rincian Teknis:</h3>
            <ul className="list-disc list-inside text-[11px] text-neutral-600 leading-relaxed space-y-1">
              {product.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </div>

          {/* ⚡ THE HERO VALUE CONVERSION: SAE-SIZER CALCULATOR */}
          {product.sizes[0] !== 'All Size' && product.sizes[0] !== 'One Size' && (
            <div className="border border-amber-200 bg-amber-50/50 rounded-lg p-4 space-y-3 shadow-xs">
              <div className="flex items-center gap-1.5 text-amber-900">
                <Check className="w-4 h-4 bg-amber-800 text-white rounded-full p-0.5" />
                <h4 className="text-xs uppercase font-mono tracking-wider font-extrabold">Sae-Size Estimator: Temukan Ukuranmu</h4>
              </div>
              <p className="text-[11px] text-amber-800 leading-normal">
                Masukan tinggi dan berat badanmu untuk menghitung ukuran SAECLOTH paling pas secara instan!
              </p>

              <form onSubmit={handleCalculateSize} className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono tracking-wide uppercase text-neutral-500 font-bold block mb-1">Tinggi Badan (cm)</label>
                  <input
                    type="number"
                    placeholder="Contoh: 172"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs border border-neutral-200 rounded bg-white text-neutral-800 font-mono font-semibold focus:border-amber-700 focus:outline-none"
                    min="100"
                    max="220"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono tracking-wide uppercase text-neutral-500 font-bold block mb-1">Berat Badan (kg)</label>
                  <input
                    type="number"
                    placeholder="Contoh: 65"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs border border-neutral-200 rounded bg-white text-neutral-800 font-mono font-semibold focus:border-amber-700 focus:outline-none"
                    min="30"
                    max="150"
                    required
                  />
                </div>

                <div className="col-span-2 flex items-center justify-between gap-3 mt-1.5 pt-2 border-t border-amber-200/40">
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-600 cursor-pointer">
                      <input
                        type="radio"
                        name="fitStyle"
                        checked={fitStyle === 'standard'}
                        onChange={() => setFitStyle('standard')}
                        className="accent-amber-800"
                      />
                      Fit Pas Badan
                    </label>
                    <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-600 cursor-pointer">
                      <input
                        type="radio"
                        name="fitStyle"
                        checked={fitStyle === 'oversized'}
                        onChange={() => setFitStyle('oversized')}
                        className="accent-amber-800"
                      />
                      Oversized Style 🇯🇵
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="bg-amber-800 hover:bg-amber-900 border border-amber-800 text-white font-mono uppercase text-[10px] font-bold px-3.5 py-1.5 rounded transition-transform active:scale-95 cursor-pointer"
                  >
                    Hitung Size
                  </button>
                </div>
              </form>

              {calculatedSize && (
                <div className="bg-amber-100 border border-amber-200 rounded p-2.5 text-center flex items-center justify-center gap-2 animate-bounce">
                  <span className="text-xs text-amber-900 font-bold">Rekomendasi Terbaikmu:</span>
                  <span className="text-base font-extrabold text-amber-950 font-mono bg-white border border-amber-200 rounded px-2 py-0.5">
                    SIZE {calculatedSize}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Color Selection Swatch */}
          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-neutral-400 font-bold mb-2 block">PILIH WARNA:</span>
            <div className="flex gap-2">
              {product.colors.map((color) => {
                const isSelected = selectedColor === color;
                return (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`text-xs px-3.5 py-1.5 rounded font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-500'
                    }`}
                  >
                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Guide Table with interactive sizing */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs uppercase font-mono tracking-widest text-neutral-400 font-bold">PILIH UKURAN:</span>
              <span className="text-[11px] text-neutral-400 font-serif italic">Size fitting standar lokal</span>
            </div>
            
            <div className="flex flex-wrap gap-2.5 mb-2">
              {product.sizes.map((size) => {
                const isAvailable = (product.stock[size] ?? 0) > 0;
                const isSelected = selectedSize === size;
                const qty = product.stock[size] ?? 0;

                return (
                  <button
                    key={size}
                    disabled={!isAvailable}
                    onClick={() => setSelectedSize(size)}
                    className={`text-xs font-mono px-3.5 py-2.5 rounded font-bold border transition-all cursor-pointer relative flex flex-col items-center justify-center min-w-[50px] ${
                      !isAvailable
                        ? 'bg-neutral-50 text-neutral-300 border-neutral-150 line-through cursor-not-allowed'
                        : isSelected
                        ? 'bg-neutral-950 text-white border-neutral-950 shadow-md scale-105'
                        : 'bg-white text-neutral-800 border-neutral-200 hover:border-neutral-800'
                    }`}
                  >
                    <span>{size}</span>
                    {qty > 0 && qty <= 3 && (
                      <span className="text-[8px] text-amber-500 font-bold leading-none mt-1">Sisa {qty}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Sizes Measurements display */}
            {selectedSize && selectedSize !== 'All Size' && selectedSize !== 'One Size' && (
              <div className="bg-neutral-50 border border-neutral-150 rounded p-2.5 text-[11px] text-neutral-600 font-mono grid grid-cols-3 text-center mb-4">
                <div>Lebar Dada: <span className="font-bold text-neutral-800">{getSizeMeasurements(selectedSize).chest}</span></div>
                <div>Panjang Baju: <span className="font-bold text-neutral-800">{getSizeMeasurements(selectedSize).length}</span></div>
                <div>Panjang Lengan: <span className="font-bold text-neutral-800">{getSizeMeasurements(selectedSize).sleeve}</span></div>
              </div>
            )}
          </div>

          {/* Add-to-cart master button */}
          <div className="pt-2">
            <button
              onClick={handleAdd}
              disabled={!selectedSize}
              className={`w-full py-4 rounded-lg text-sm font-bold uppercase tracking-widest shadow transition-transform focus:outline-none cursor-pointer flex items-center justify-center gap-3 ${
                selectedSize
                  ? 'bg-neutral-900 hover:bg-amber-800 text-white hover:shadow-lg active:scale-[0.98]'
                  : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
              }`}
              id="pdp-add-to-cart-btn"
            >
              <span>{selectedSize ? `Masukan Ke Keranjang Belanja` : 'Pilih Ukuran Terlebih Dahulu'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-neutral-400 text-center mt-2.5">
              🔒 Checkout aman dengan enkripsi SSL. Dukungan return barang cacat/salah size tanpa tanya.
            </p>
          </div>

          {/* Customer Reviews Section */}
          <div className="border-t border-neutral-100 pt-6 space-y-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-neutral-500" />
              <h3 className="text-xs uppercase font-mono tracking-widest text-neutral-800 font-extrabold">Ulasan Jujur Pembeli ({product.reviews.length})</h3>
            </div>

            <div className="space-y-4">
              {product.reviews.map((review) => (
                <div key={review.id} className="border-b border-neutral-50 pb-4 last:border-none">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-800">{review.name}</span>
                    <span className="text-[10px] text-neutral-400 font-mono">{review.date}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 my-1">
                    <div className="flex text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-2.5 h-2.5 ${i < review.rating ? 'fill-amber-500' : 'text-neutral-200'}`} />
                      ))}
                    </div>
                    <span className="text-[10px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded font-mono font-semibold">
                      Beli Size: {review.sizePurchased}
                    </span>
                    <span className="text-[10px] text-neutral-500 italic">
                      &bull; Fitur: Ukuran {review.fitsWell}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-600 leading-normal font-serif">
                    "{review.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
