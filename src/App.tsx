import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AIStylist from './components/AIStylist';
import Lookbook from './components/Lookbook';
import { PRODUCTS } from './data';
import { Product, CartItem, Category } from './types';
import { Sparkles, ArrowRight, ArrowRightLeft, ShieldCheck, Heart, Volume2, Star, Check, SlidersHorizontal, Trash2, Calendar, ShoppingBag } from 'lucide-react';
import AdminPanel from './components/AdminPanel';

export default function App() {
  // Dynamic Products state loaded from localStorage, with fallback to hardcoded catalog
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sae_custom_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });
  // Tabs: 'home' | 'shop' | 'lookbook' | 'about'
  const [currentTab, setCurrentTab] = useState<string>('home');
  
  // Theme state: 'light' | 'dark'
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('sae_theme');
    if (saved) return saved as 'light' | 'dark';
    return 'light'; // default to high-contrast premium light minimal state
  });

  // Sync theme to document element and localStorage
  useEffect(() => {
    localStorage.setItem('sae_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };
  
  // Shopping Cart Persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('sae_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // UI Dialog States
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<Product | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [aiStylistOpen, setAiStylistOpen] = useState(false);

  // Checkout Promos
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoApplied, setPromoApplied] = useState('');

  // Shop Filter States
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [sortBy, setSortBy] = useState<'bestseller' | 'price-low' | 'price-high' | 'rating'>('bestseller');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  // Sync Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('sae_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product: Product, size: string, color: string) => {
    setCartItems((prev) => {
      // Check if exact size/color combination already exists
      const existingIdx = prev.findIndex(
        (item) => 
          item.product.id === product.id && 
          item.selectedSize === size && 
          item.selectedColor === color
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      } else {
        return [...prev, { product, selectedSize: size, selectedColor: color, quantity: 1 }];
      }
    });

    // Auto open cart drawer to verify addition instantly (frictionless conversion!)
    setCartDrawerOpen(true);
  };

  const handleUpdateQuantity = (idx: number, delta: number) => {
    setCartItems((prev) => {
      const copy = [...prev];
      const newQty = copy[idx].quantity + delta;
      
      if (newQty <= 0) {
        copy.splice(idx, 1);
      } else {
        copy[idx].quantity = newQty;
      }
      return copy;
    });
  };

  const handleRemoveItem = (idx: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleTriggerCheckout = (discount: number, promo: string) => {
    setDiscountAmount(discount);
    setPromoApplied(promo);
    setCartDrawerOpen(false);
    setCheckoutOpen(true);
  };

  const handleSelectProductFromStylist = (productId: string) => {
    const matched = products.find((p) => p.id === productId);
    if (matched) {
      setActiveQuickViewProduct(matched);
    }
  };

  const handleOpenQuickViewFromId = (productId: string) => {
    const matched = products.find((p) => p.id === productId);
    if (matched) {
      setActiveQuickViewProduct(matched);
    }
  };

  // Filter & Sort Logic
  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesTag = selectedTag === 'All' || p.tags.includes(selectedTag);
    return matchesCat && matchesTag;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // 'bestseller' defaults by rating / review counts sequence helper
    return b.reviewsCount - a.reviewsCount;
  });

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Quick list of all available tags across catalogue
  const allUniqueTags = ['All', 'Limited Drop', 'Best Seller', 'Diskon 24%', 'Restock', 'Smart Casual', 'Unisex'];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#0D1117] text-neutral-800 dark:text-[#C9D1D9] font-sans flex flex-col transition-colors duration-300 selection:bg-neutral-900 selection:text-white" id="saecloth-app-root">
      {/* Complete modular Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        cartCount={cartCount}
        toggleCartOpen={() => setCartDrawerOpen(true)}
        openAIStylist={() => setAiStylistOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* VIEW 1: HOMEPAGE view */}
      {currentTab === 'home' && (
        <main className="flex-grow animate-fadeIn">
          
          {/* Stunning Full-Bleed Brand Hero Banner */}
          <section className="relative h-[650px] bg-neutral-900 text-white flex items-center justify-center overflow-hidden border-b border-neutral-950" id="sae-hero-banner">
            <div className="absolute inset-0 z-0 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=1600&auto=format&fit=crop&q=80" 
                alt="Streetwear Look Background" 
                className="w-full h-full object-cover scale-105 select-none"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Elegant warm sandy radial shadow overlay */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-neutral-900/60 to-neutral-950 z-0" />

            <div className="max-w-4xl mx-auto text-center px-4 z-10 space-y-6">
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-amber-500 font-extrabold block">
                SAECLOTH Vol. 01 Limited Outfit Drop
              </span>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-sans leading-[1.1] text-white">
                TIMLESS APPAREL.<br className="hidden sm:inline" />
                ESTETIKA LOKAL PREMIUM.
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 font-serif max-w-xl mx-auto leading-relaxed italic">
                “Didesain secara khusus mengimbangi siluet boxy workwear yang tegap & minimalis. Ketebalan kain heavyweight yang nyaman, tahan lama, dan bangga diproduksi di Indonesia.”
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button
                  onClick={() => setCurrentTab('shop')}
                  className="bg-white hover:bg-amber-100 text-neutral-900 px-8 py-4 rounded text-xs font-bold uppercase tracking-widest transition-all transform hover:scale-[1.02] shadow-lg cursor-pointer"
                >
                  Buka Koleksi Toko
                </button>
                <button
                  onClick={() => setAiStylistOpen(true)}
                  className="bg-amber-800/80 hover:bg-amber-800 border border-amber-600 font-mono text-xs uppercase tracking-widest px-8 py-4 rounded text-white font-bold transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                  Rekomendasikan Ukuranku
                </button>
              </div>
            </div>

            {/* Micro details counter to build credibility */}
            <div className="absolute bottom-6 inset-x-4 z-10 hidden md:flex justify-between items-center max-w-7xl mx-auto px-6 text-neutral-400 font-mono text-[11px]">
              <span>📍 KEBAYORAN BARU, JAKSEL</span>
              <span>100% ORGANIC COMBED COTTON | STRETCH CANVASS</span>
              <span>EST. 2026 COORDS EDITION</span>
            </div>
          </section>

          {/* Value Propositions & Highlight section */}
          <section className="py-16 bg-neutral-50 px-4 sm:px-6 border-b border-neutral-100" id="sae-value-points">
            <div className="max-w-7xl mx-auto text-center space-y-12">
              <div className="max-w-md mx-auto space-y-2">
                <h2 className="font-sans font-extrabold text-2xl text-neutral-900 tracking-tight">Kualitas Standar Stayhoop</h2>
                <p className="text-xs text-neutral-500">Merapikan look harianmu tanpa ribet dengan 3 fokus pembuatan utama kami.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white border border-neutral-150 p-6 rounded-lg text-left shadow-sm space-y-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-800">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans font-bold text-sm text-neutral-950 uppercase tracking-widest">Kain Heavyweight 240 GSM</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">Kaos heavyweight katun bergramasi tebal. Kokoh mempertahankan siluet bahu agar postur tubuh terlihat bidang namun sangat adem di kulit tropis.</p>
                </div>

                <div className="bg-white border border-neutral-150 p-6 rounded-lg text-left shadow-sm space-y-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-800">
                    <ArrowRightLeft className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans font-bold text-sm text-neutral-950 uppercase tracking-widest">Double Seam Rib 3 cm</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">Kerah kaos double stitching setebal 3cm menjamin leher tidak melar sehabis dicuci belasan kali. Kokoh, aman, dan menjaga bentuk penampilan.</p>
                </div>

                <div className="bg-white border border-neutral-150 p-6 rounded-lg text-left shadow-sm space-y-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-800">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans font-bold text-sm text-neutral-950 uppercase tracking-widest">Sewn Locally In Jakarta</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">Setiap benang, saku cargo, ritsleting YKK, dan kancing antique kami dikerjakan teliti oleh penjahit lokal terampil berpengalaman belasan tahun.</p>
                </div>
              </div>
            </div>
          </section>

          {/* High-Conversion featured drops Grid */}
          <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6" id="sae-catalog-featured">
            <div className="flex flex-col sm:flex-row justify-between items-baseline gap-4 mb-10 pb-4 border-b border-neutral-100">
              <div>
                <span className="text-xs tracking-widest font-mono text-amber-800 uppercase font-extrabold block">Bestsellers Drops</span>
                <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-neutral-950 tracking-tight leading-none mt-1">Sobat SAE Pilihan Teratas</h2>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTag('All');
                  setCurrentTab('shop');
                }}
                className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-0.5 hover:text-amber-700 transition-colors flex items-center gap-1 cursor-pointer"
              >
                Lihat Semua Koleksi Kemeja & Celana <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Feature products layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {products.slice(0, 4).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenQuickView={(p) => setActiveQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </section>

          {/* Immersive interactive outfit builder widget banner */}
          <section className="bg-neutral-950 text-white rounded-2xl mx-4 sm:mx-6 md:mx-auto max-w-7xl p-8 sm:p-12 border border-neutral-900 shadow-2xl relative overflow-hidden my-12" id="sae-interactive-coords">
            <div className="absolute top-0 right-0 opacity-25 translate-x-12 -translate-y-12">
              <Sparkles className="w-96 h-96 text-amber-400 rotate-12 animate-pulse" />
            </div>

            <div className="max-w-2xl text-left space-y-6 z-10 relative">
              <span className="text-xs uppercase font-mono tracking-widest text-amber-500 font-extrabold bg-neutral-900 border border-neutral-800 py-1.5 px-3.5 rounded">
                Sae-Stylist Recommendation
              </span>
              <h2 className="font-sans font-extrabold text-2xl sm:text-4xl text-neutral-100 tracking-tight leading-tight">
                Bingung Mix & Match Ukuran / Warna?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 font-serif leading-relaxed italic">
                “Bicarakan tinggi badanmu kepada Sae-Stylist. Asistem AI kami secara instan menghitung kecocokan ukuran standard local fitting-mu secara detail & merekomendasikan look kemeja cuban maupun t-shirt boxy yang masih ada stok ready hari ini!”
              </p>

              <button
                onClick={() => setAiStylistOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded text-xs font-bold uppercase tracking-widest transition-transform transform active:scale-95 flex items-center gap-2 cursor-pointer animate-pulse"
              >
                <Sparkles className="w-4 h-4 text-indigo-200 animate-pulse" />
                Mulai Konsultasi Fesyen Gratis
              </button>
            </div>
          </section>

          {/* High converting Social Proof Review Slide */}
          <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 border-t border-neutral-100" id="sae-testimonials">
            <div className="text-center max-w-md mx-auto space-y-2 mb-12">
              <span className="text-xs tracking-widest font-mono text-neutral-400 uppercase font-bold">Social Proof Ulasan</span>
              <h2 className="font-sans font-extrabold text-2xl text-neutral-900 tracking-tight">Komentar Sobat SAE</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                { name: 'Ardiansyah R.', text: 'Bahan kemeja Camp Collar Linen-nya juara banget, dipake liburan ga gerah sama sekali. Motif kancing kayunya dapet compliment dari temen-temen pas nongkrong.', rating: 5, prodName: 'Camp Collar Linen Shirt' },
                { name: 'Rara Melodie', text: 'Tote bagnnya muat laptop 16 inch aku ama binder kuliah sekaligus, jahitannya tebel bgt ga takut jebol. Recommended bgt buat daily gear!', rating: 5, prodName: 'Canvas Utility Tote Bag' },
                { name: 'Genta Satria', text: 'Cutting boxy oversized tebalnya gokil bgt mirip brand luar harga jutaan tp ini murah bgt cm 100rban. SAECLOTH beneran Local Pride sesungguhnya.', rating: 5, prodName: 'Oversized Heavyweight Tee' }
              ].map((t, idx) => (
                <div key={idx} className="bg-neutral-50/50 border border-neutral-150 p-5 rounded-lg text-left space-y-3 relative">
                  <div className="flex text-amber-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-600 italic leading-relaxed">"{t.text}"</p>
                  <div className="pt-2 border-t border-neutral-200/60 flex items-center justify-between text-[11px]">
                    <span className="font-bold text-neutral-800">{t.name}</span>
                    <span className="text-neutral-500 font-mono">Beli: {t.prodName}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </main>
      )}

      {/* VIEW 2: SHOP PAGE (KOLEKSI) with rich filtering systems */}
      {currentTab === 'shop' && (
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-fadeIn" id="sae-catalog-shop">
          
          {/* Header Title block */}
          <div className="mb-8 space-y-2">
            <span className="text-xs tracking-[0.2em] font-mono uppercase text-amber-700 font-bold block">Apparel Drops</span>
            <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-neutral-950 tracking-tight">Koleksi Lengkap SAECLOTH</h1>
            <p className="text-xs text-neutral-500">Gunakan filter cerdas di samping untuk mencari bahan kain dan siluet boxy favoritmu.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Sidebar filter modules */}
            <aside className="w-full lg:w-1/4 p-4 rounded-xl border border-neutral-150 bg-neutral-50 space-y-6 flex-shrink-0" id="shop-sidebar-filters">
              
              {/* Reset Control header */}
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-neutral-800 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filter Produk
                </span>
                {(selectedCategory !== 'All' || selectedTag !== 'All' || sortBy !== 'bestseller') && (
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setSelectedTag('All');
                      setSortBy('bestseller');
                    }}
                    className="text-[10px] uppercase font-mono text-amber-800 hover:text-amber-950 font-bold cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Module 1: Categories filter list */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">Kategori Busana:</h4>
                <div className="flex flex-col gap-1.5">
                  {['All', 'T-Shirts', 'Shirts', 'Pants', 'Jackets', 'Caps & Bags'].map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat as Category | 'All')}
                        className={`text-left text-xs py-1.5 px-2.5 rounded transition-colors w-full cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-neutral-900 text-white font-bold'
                            : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200/50'
                        }`}
                      >
                        <span>{cat}</span>
                        {isSelected && <span className="text-[10px] font-mono">✔️</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Module 2: Tag Badge Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">Highlight Drops:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {allUniqueTags.map((tag) => {
                    const isSelected = selectedTag === tag;
                    return (
                      <button
                        key={tag}
                        onClick={() => setSelectedTag(tag)}
                        className={`text-[10px] font-mono px-2.5 py-1.5 rounded-full border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-amber-800 text-white border-amber-850 font-bold shadow-xs'
                            : 'bg-white text-neutral-500 border-neutral-200 hover:border-neutral-500'
                        }`}
                      >
                        {tag === 'All' ? 'Tampilkan Semua' : tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Module 3: Sort selector dropdown values */}
              <div className="space-y-2.5 pt-3 border-t border-neutral-200">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 font-bold">Urutkan Berdasarkan:</h4>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-white border border-neutral-200 text-xs px-2 py-2 rounded text-neutral-800 focus:outline-none focus:border-amber-700 font-medium"
                >
                  <option value="bestseller">🔥 Produk Terpopuler</option>
                  <option value="price-low">💵 Harga Terendah</option>
                  <option value="price-high">📈 Harga Tertinggi</option>
                  <option value="rating">⭐️ Rating Pembeli</option>
                </select>
              </div>

            </aside>

            {/* Product display listings grid */}
            <div className="w-full lg:w-3/4 space-y-6">
              
              {/* Active Filter Indicator block */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-3 border border-neutral-100 bg-neutral-50/50 rounded-lg text-xs">
                <span className="font-mono text-neutral-500">
                  Menampilkan <strong className="text-neutral-800">{filteredProducts.length}</strong> produk lokasimu
                </span>
                
                <div className="flex gap-2">
                  {selectedCategory !== 'All' && (
                    <span className="bg-neutral-900 text-white text-[10px] font-mono py-1 px-2.5 rounded flex items-center gap-1">
                      {selectedCategory}
                      <button onClick={() => setSelectedCategory('All')} className="font-bold text-neutral-400 hover:text-white cursor-pointer">x</button>
                    </span>
                  )}
                  {selectedTag !== 'All' && (
                    <span className="bg-amber-800 text-white text-[10px] font-mono py-1 px-2.5 rounded flex items-center gap-1">
                      {selectedTag}
                      <button onClick={() => setSelectedTag('All')} className="font-bold text-amber-300 hover:text-white cursor-pointer">x</button>
                    </span>
                  )}
                </div>
              </div>

              {/* Empty state if query matches nothing */}
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-neutral-50 rounded-xl space-y-4 border border-dashed border-neutral-200">
                  <div className="bg-neutral-100 p-4 rounded-full inline-block text-neutral-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-neutral-800 uppercase tracking-widest text-xs">Produk Tidak Ditemukan</h3>
                    <p className="text-xs text-neutral-500 mt-1 max-w-[320px] mx-auto">Coba bersihkan filter pencarian atau bicarakan pakaian impianmu ke stylist asisten di kanan!</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setSelectedTag('All');
                    }}
                    className="bg-neutral-900 text-white font-mono text-[10px] uppercase tracking-wider font-extrabold px-5 py-2 rounded cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenQuickView={(p) => setActiveQuickViewProduct(p)}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}

            </div>

          </div>
        </main>
      )}

      {/* VIEW 3: LOOKBOOK VIEW */}
      {currentTab === 'lookbook' && (
        <main className="flex-grow">
          <Lookbook
            onSelectProduct={handleSelectProductFromStylist}
            onOpenQuickView={handleOpenQuickViewFromId}
            setCurrentTab={setCurrentTab}
            products={products}
          />
        </main>
      )}

      {/* VIEW 4: BRAND STORY VIEW */}
      {currentTab === 'about' && (
        <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-12 animate-fadeIn text-left" id="sae-brand-story">
          
          <div className="text-center max-w-md mx-auto space-y-2">
            <span className="text-xs tracking-[0.25em] font-mono uppercase text-amber-800 font-bold block">Filosofi Lokal</span>
            <h1 className="font-sans font-extrabold text-3xl text-neutral-950 tracking-tight leading-none">The SAECLOTH Creed</h1>
            <div className="h-0.5 w-16 bg-amber-800 mx-auto mt-2"></div>
          </div>

          <div className="aspect-video rounded-xl overflow-hidden shadow-lg border border-neutral-100 bg-neutral-100">
            <img 
              src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80" 
              alt="Brand Atelier sewing machine" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-neutral-600 font-serif">
            <p className="font-sans font-bold text-neutral-900 text-base leading-snug">
              "SAE" dalam bahasa Jawa halus berarti baik, unggul, atau molek. Bagi kami, nama ini bukan sekadar lambang identitas, melainkan kesepakatan harian untuk melahirkan produk yang bener-bener baik bagi yang memproduksi dan molek bagi yang memakainya.
            </p>

            <p>
              Berawal di sudut kecil Kebayoran Baru, Jakarta Selatan pada awal tahun 2026, SAECLOTH lahir dari kelelahan melihat tren fesyen cepat (fast-fashion) global yang rentan rusak sehabis beberapa kali pakai. Kami memilih jalur sunyi: memproduksi busana dengan material katun heavyweight 20s gramasi tebal 240 GSM, linen rayon blend bermotor sejuk tinggi, serta washed canvas berbobot kokoh.
            </p>

            <div className="bg-amber-50 p-6 rounded-lg text-amber-950 border border-amber-100 space-y-3 font-sans">
              <h3 className="font-bold text-xs uppercase tracking-wider font-mono">3 Pilar Utama Ketahanan Pakaian Kami:</h3>
              <ul className="list-disc list-inside text-xs leading-relaxed space-y-1 text-amber-900">
                <li><strong className="text-amber-950">Pre-Shrunken Processing</strong>: Serat kain disusutkan sebelum dijahit, menjamin ukuran bajumu tidak akan berubah mengecil setelah dicuci berulang kali di rumah.</li>
                <li><strong className="text-amber-950">Active Stitch Standard</strong>: Jahitan rip leher menggunakan double-seam setebal 3cm, disandingkan benang katun impor super kuat anti putus.</li>
                <li><strong className="text-amber-950">Functional Pockets Structure</strong>: Saku cargo utility berbentuk 3 dimensi berdimensi besar untuk mengemban dompet, gantungan kunci, powerbank tanpa merusak siluet lipatan celana kamu.</li>
              </ul>
            </div>

            <p>
              Kami mengundang Anda untuk mengadopsi pilar fesyen timelss kami. Nikmati proses layering Chore Jacket canvas, longgarkan bahu dengan T-shirt Boxy, atau temukan keheningan sejuk di bawah kemeja Camp Collar Linen kami. 
            </p>
          </div>

          <div className="pt-8 border-t border-neutral-100 text-center">
            <button
              onClick={() => setCurrentTab('shop')}
              className="bg-neutral-950 hover:bg-amber-800 text-white px-8 py-4 rounded text-xs font-bold uppercase tracking-widest cursor-pointer shadow transition-transform active:scale-95"
            >
              Coba Apparel SAECLOTH Pertama Anda
            </button>
          </div>
        </main>
      )}

      {/* VIEW 5: ADMIN SYSTEM VIEW */}
      {currentTab === 'admin' && (
        <main className="flex-grow">
          <AdminPanel
            products={products}
            setProducts={setProducts}
            defaultProducts={PRODUCTS}
          />
        </main>
      )}

      {/* FOOTER element */}
      <Footer />

      {/* DIALOG PORTALS SECTION */}

      {/* Portal 1: Detailed PDP Modal */}
      {activeQuickViewProduct && (
        <ProductDetailModal
          product={activeQuickViewProduct}
          onClose={() => setActiveQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Portal 2: Shopping Cart Drawer slide out of the right */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleTriggerCheckout}
        products={products}
      />

      {/* Portal 3: One-Page Checkout system modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        discountAmount={discountAmount}
        promoApplied={promoApplied}
        onClearCart={handleClearCart}
      />

      {/* Portal 4: Speak with Sae-Stylist Assistant Box */}
      <AIStylist
        isOpen={aiStylistOpen}
        onClose={() => setAiStylistOpen(false)}
        onSelectProduct={handleSelectProductFromStylist}
      />

    </div>
  );
}
