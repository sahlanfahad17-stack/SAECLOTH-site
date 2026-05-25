import React, { useState, useEffect } from 'react';
import { Product, Category, Review } from '../types';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  RotateCcw, 
  Sparkles, 
  FileText, 
  Image as ImageIcon, 
  Layers, 
  CheckCircle, 
  CreditCard, 
  TrendingDown, 
  Lock
} from 'lucide-react';

interface AdminPanelProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  defaultProducts: Product[];
}

export default function AdminPanel({ products, setProducts, defaultProducts }: AdminPanelProps) {
  // --- BANK DETAILS STATE ---
  const [bankName, setBankName] = useState(() => localStorage.getItem('sae_bank_name') || 'BCA Virtual Account');
  const [bankNumber, setBankNumber] = useState(() => localStorage.getItem('sae_bank_number') || '88022 081234567890');
  const [bankHolder, setBankHolder] = useState(() => localStorage.getItem('sae_bank_holder') || 'SAE CLOTHING INDONESIA');
  const [bankSaveSuccess, setBankSaveSuccess] = useState(false);

  // --- CATALOG PRODUCT STATE (ADD / EDIT FORM) ---
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<Category>('T-Shirts');
  const [prodPrice, setProdPrice] = useState<number>(185000);
  const [prodComparePrice, setProdComparePrice] = useState<number | ''>('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImg1, setProdImg1] = useState('');
  const [prodImg2, setProdImg2] = useState('');
  const [prodSizes, setProdSizes] = useState<string[]>(['S', 'M', 'L', 'XL']);
  const [prodColors, setProdColors] = useState<string>('Hitam, Putih');
  const [prodTags, setProdTags] = useState<string>('New Drop');
  
  // Bullets lists
  const [prodDetailsInput, setProdDetailsInput] = useState<string>(
    'Bahan: 100% Cotton Combed Premium\nJahitan rapi standar ekspor\nNyaman dipake harian bergaya streetwear'
  );

  // Stock per size mapping
  const [prodStock, setProdStock] = useState<Record<string, number>>({
    'S': 10,
    'M': 10,
    'L': 10,
    'XL': 10,
    'All Size': 10,
    'One Size': 10
  });

  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Available standard sizes to pick
  const ALL_SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'All Size', 'One Size'];

  // Handle bank info submit
  const handleSaveBank = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('sae_bank_name', bankName);
    localStorage.setItem('sae_bank_number', bankNumber);
    localStorage.setItem('sae_bank_holder', bankHolder);
    
    // Also trigger custom event to notify checkout modal in case it is open
    window.dispatchEvent(new Event('storage'));
    
    setBankSaveSuccess(true);
    setTimeout(() => setBankSaveSuccess(false), 3000);
  };

  // Pre-fill form when editing
  const handleStartEdit = (product: Product) => {
    setEditingId(product.id);
    setProdName(product.name);
    setProdCategory(product.category);
    setProdPrice(product.price);
    setProdComparePrice(product.compareAtPrice || '');
    setProdDesc(product.description || '');
    setProdImg1(product.images[0] || '');
    setProdImg2(product.images[1] || '');
    setProdSizes(product.sizes || []);
    setProdColors(product.colors ? product.colors.join(', ') : 'Hitam');
    setProdTags(product.tags ? product.tags.join(', ') : 'New Drop');
    setProdDetailsInput(product.details ? product.details.join('\n') : '');
    
    // Merge existing product stock with standard structure
    const updatedStock = { ...prodStock };
    ALL_SIZE_OPTIONS.forEach(s => {
      if (product.stock && product.stock[s] !== undefined) {
        updatedStock[s] = product.stock[s];
      } else {
        updatedStock[s] = 0;
      }
    });
    setProdStock(updatedStock);
    
    // Scroll form to top view smoothly
    const element = document.getElementById('admin-form-anchor');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditingId(null);
    clearProductForm();
  };

  // Clear Form
  const clearProductForm = () => {
    setProdName('');
    setProdCategory('T-Shirts');
    setProdPrice(185000);
    setProdComparePrice('');
    setProdDesc('');
    setProdImg1('');
    setProdImg2('');
    setProdSizes(['S', 'M', 'L', 'XL']);
    setProdColors('Hitam, Putih');
    setProdTags('New Drop');
    setProdDetailsInput('Bahan: 100% Cotton Combed Premium\nJahitan rapi standar ekspor\nNyaman dipake harian bergaya streetwear');
    setProdStock({
      'S': 10,
      'M': 10,
      'L': 10,
      'XL': 10,
      'All Size': 10,
      'One Size': 10
    });
  };

  // Create or Update Product
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!prodName.trim()) {
      setFormError('Nama Produk wajib diisi.');
      return;
    }

    if (!prodImg1.trim()) {
      setFormError('Minimal sediakan 1 alamat Gambar Utama.');
      return;
    }

    // Prepare sizes & cleanup stock values
    const selectedSizes = prodSizes.filter(s => prodSizes.includes(s));
    if (selectedSizes.length === 0) {
      setFormError('Pilih minimal satu varian Ukuran (Size).');
      return;
    }

    // Build specific stock map only for selected sizes
    const stockMap: Record<string, number> = {};
    selectedSizes.forEach(sz => {
      stockMap[sz] = Number(prodStock[sz]) || 0;
    });

    const parsedColors = prodColors ? prodColors.split(',').map(c => c.trim()).filter(Boolean) : ['Hitam'];
    const parsedTags = prodTags ? prodTags.split(',').map(t => t.trim()).filter(Boolean) : [];
    const parsedDetails = prodDetailsInput ? prodDetailsInput.split('\n').map(d => d.trim()).filter(Boolean) : [];
    const imagesArray = [prodImg1.trim()];
    if (prodImg2.trim()) imagesArray.push(prodImg2.trim());

    if (editingId) {
      // EDIT MODE
      setProducts(prev => {
        const updated = prev.map(p => {
          if (p.id === editingId) {
            return {
              ...p,
              name: prodName,
              category: prodCategory,
              price: prodPrice,
              compareAtPrice: prodComparePrice ? Number(prodComparePrice) : undefined,
              images: imagesArray,
              description: prodDesc,
              sizes: selectedSizes,
              colors: parsedColors,
              tags: parsedTags,
              details: parsedDetails,
              stock: stockMap
            };
          }
          return p;
        });
        localStorage.setItem('sae_custom_products', JSON.stringify(updated));
        return updated;
      });
      setFormSuccess('Catalog Produk berhasil diperbarui!');
      setEditingId(null);
    } else {
      // ADD MODE
      const newId = 'sae-custom-' + Date.now();
      
      const newProduct: Product = {
        id: newId,
        name: prodName,
        category: prodCategory,
        price: prodPrice,
        compareAtPrice: prodComparePrice ? Number(prodComparePrice) : undefined,
        images: imagesArray,
        description: prodDesc || 'Deskripsi pakaian premium SAE yang diproduksi secara teliti untuk kenyamanan sehari-hari.',
        sizes: selectedSizes,
        colors: parsedColors,
        rating: 5.0,
        reviewsCount: 0,
        tags: parsedTags,
        details: parsedDetails.length > 0 ? parsedDetails : ['Bahan premium pilihan khas lokal', 'Jahitan kokoh & awet', 'Unisex fit modern'],
        stock: stockMap,
        reviews: []
      };

      setProducts(prev => {
        const updated = [newProduct, ...prev];
        localStorage.setItem('sae_custom_products', JSON.stringify(updated));
        return updated;
      });
      setFormSuccess(`Produk "${prodName}" berhasil ditambahkan ke katalog!`);
    }

    clearProductForm();
  };

  // Toggle size active state
  const handleSizeToggle = (sz: string) => {
    setProdSizes(prev => {
      if (prev.includes(sz)) {
        return prev.filter(s => s !== sz);
      } else {
        return [...prev, sz];
      }
    });
  };

  // Handle stock value input change
  const handleStockChange = (sz: string, val: string) => {
    const num = parseInt(val, 10);
    setProdStock(prev => ({
      ...prev,
      [sz]: isNaN(num) ? 0 : num
    }));
  };

  // Delete Product
  const handleDeleteProduct = (productId: string, productName: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus produk "${productName}" dari galeri toko?`)) {
      setProducts(prev => {
        const filtered = prev.filter(p => p.id !== productId);
        localStorage.setItem('sae_custom_products', JSON.stringify(filtered));
        return filtered;
      });
      alert(`Produk "${productName}" telah dihapus.`);
    }
  };

  // Reset to original data catalog
  const handleRestoreDefaults = () => {
    if (window.confirm('Apakah Anda ingin memulihkan semua produk katalog ke pengaturan awal pabrik (default demo SAE)? Produk baru yang Anda buat akan terhapus.')) {
      localStorage.removeItem('sae_custom_products');
      setProducts(defaultProducts);
      alert('Katalog produk berhasil dipulihkan!');
    }
  };

  // Quick auto-populate helper with gorgeous placeholder photos to make testing easy & look spectacular
  const handleLoadSamplePhoto = (num: number) => {
    const samples = [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80', // yellow tee
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&auto=format&fit=crop&q=80', // elegant white shirt
      'https://images.unsplash.com/photo-1551854838-212c50b4c184?w=800&auto=format&fit=crop&q=80', // dark jacket
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=80', // blue pants
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80'  // retro cap
    ];
    if (num === 1) {
      setProdImg1(samples[Math.floor(Math.random() * samples.length)]);
    } else {
      setProdImg2(samples[Math.floor(Math.random() * samples.length)]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12 animate-fadeIn" id="sae-admin-section">
      
      {/* Dynamic Header */}
      <div className="border border-neutral-150 rounded-lg p-6 sm:p-8 bg-white dark:bg-[#161B22] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6" id="admin-form-anchor">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/20 px-3 py-1 rounded text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
            <Lock className="w-3 h-3" />
            ADMIN SECURITY ACCESS CONTROL
          </div>
          <h2 className="font-sans font-extrabold text-2xl text-neutral-800 dark:text-[#F0F6FC] tracking-tight">
            Creative Unit &bull; Portal Kelola Toko
          </h2>
          <p className="text-xs text-neutral-500 max-w-xl leading-relaxed">
            Selamat datang di Konsol Katalog Utama. Halaman ini didesain khusus bagi pemilik brand <strong>SAECLOTH</strong> untuk memperbarui stok dagang, menambahkan produk Limited Drop terbaru, serta memodifikasi rekening bank langsung tanpa coding.
          </p>
        </div>

        <button
          onClick={handleRestoreDefaults}
          className="flex items-center gap-2 px-4 py-2 border border-[#30363D]/30 dark:border-[#30363D] hover:border-indigo-500 bg-white dark:bg-[#0D1117] hover:bg-neutral-50 dark:hover:bg-[#161B22] text-xs font-mono font-bold text-neutral-700 dark:text-[#C9D1D9] transition-all rounded-sm cursor-pointer shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5 text-indigo-500 animate-spin-slow" />
          RESET CATALOG KE DEFAULT
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* --- LEFT HAND SIDE: FORMS CONTROL --- */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Form 1: bank account detail controls */}
          <div className="border border-neutral-150 rounded-lg bg-white dark:bg-[#161B22] p-6 space-y-6 shadow-sm">
            <div className="flex items-center gap-2.5 pb-3 border-b border-neutral-100 dark:border-[#30363D]">
              <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 rounded-sm">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-sm text-neutral-800 dark:text-[#F0F6FC]">
                  Kelola Rekening Transaksi Bank / VA
                </h3>
                <p className="text-[11px] text-neutral-500">Pemberitahuan rekening ini akan otomatis tampil saat pembeli menyelesaikan kasir checkout.</p>
              </div>
            </div>

            <form onSubmit={handleSaveBank} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono tracking-wider text-neutral-500 uppercase block font-bold">Nama Bank & Channel</label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="Contoh: Virtual Account BCA, Bank Mandiri"
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-mono"
                    required
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono tracking-wider text-neutral-500 uppercase block font-bold">Nomor Rekening / VA</label>
                  <input
                    type="text"
                    value={bankNumber}
                    onChange={(e) => setBankNumber(e.target.value)}
                    placeholder="Contoh: 88022 081234567890"
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono tracking-wider text-neutral-500 uppercase block font-bold">Nama Pemilik Rekening (A/N)</label>
                <input
                  type="text"
                  value={bankHolder}
                  onChange={(e) => setBankHolder(e.target.value)}
                  placeholder="Contoh: SAE CLOTHING JAKARTA / PT SAE"
                  className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-sans"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  {bankSaveSuccess && (
                    <span className="text-[11px] font-bold text-emerald-500 flex items-center gap-1 animate-fadeIn">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Detail Rekening berhasil disimpan!
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs uppercase font-extrabold tracking-widest rounded-sm transition-all focus:outline-none shadow cursor-pointer relative"
                >
                  SIMPAN REKENING
                </button>
              </div>
            </form>
          </div>

          {/* Form 2: product catalog additions and edits */}
          <div className="border border-neutral-150 rounded-lg bg-white dark:bg-[#161B22] p-6 space-y-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-[#30363D]">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 rounded-sm">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-sm text-neutral-800 dark:text-[#F0F6FC]">
                    {editingId ? 'Edit Detail Produk Pakaian' : 'Tambah Katalog Baru'}
                  </h3>
                  <p className="text-[11px] text-neutral-500">Isi formulir spesifikasi pakaian lokal di bawah untuk meletakkan barang dagang.</p>
                </div>
              </div>

              {editingId && (
                <button
                  onClick={handleCancelEdit}
                  className="text-xs font-mono text-neutral-400 hover:text-red-500 p-1 cursor-pointer transition-colors"
                >
                  Batal Edit
                </button>
              )}
            </div>

            {formError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded text-xs leading-relaxed animate-fadeIn">
                ⚠️ <strong>Gagal menyimpan:</strong> {formError}
              </div>
            )}

            {formSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 p-3 rounded text-xs leading-relaxed animate-fadeIn">
                ✨ <strong>Selesai:</strong> {formSuccess}
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="space-y-5 text-xs text-neutral-700 dark:text-[#C9D1D9]">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">NAMA MODEL CLOTHING</label>
                  <input
                    type="text"
                    placeholder="Contoh: SAE Comfort Chino Pants"
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-sans font-medium"
                    required
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">KATEGORI PRODUK</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as Category)}
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 bg-white dark:bg-[#0B0E14] font-medium"
                  >
                    <option value="T-Shirts">T-Shirts (Kaos)</option>
                    <option value="Shirts">Shirts (Kemeja)</option>
                    <option value="Pants">Pants (Celana)</option>
                    <option value="Jackets">Jackets (Jaket & Outer)</option>
                    <option value="Caps & Bags">Caps & Bags (Aksesori)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">HARGA JUAL RAW (RP)</label>
                  <input
                    type="number"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    placeholder="Contoh: 189000"
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-mono"
                    required
                    min={1000}
                  />
                </div>
                
                <div className="space-y-1.5 opacity-90">
                  <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block flex items-center gap-1">
                    HARGA SEBELUM DISKON (OPTIONAL)
                    <TrendingDown className="w-3 h-3 text-red-500" />
                  </label>
                  <input
                    type="number"
                    value={prodComparePrice}
                    onChange={(e) => setProdComparePrice(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="Bila dicoret, contoh: 249000"
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-mono"
                    min={1000}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">DESKRIPSI LENGKAP PRODUK</label>
                <textarea
                  placeholder="Ceritakan detail fungsional, kemewahan material kain, rincian kecocokan fitting tubuh, dsb..."
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-sans h-20 leading-relaxed"
                  required
                />
              </div>

              {/* Photos configuration */}
              <div className="p-4 bg-neutral-50 dark:bg-[#0B0E14] border border-neutral-200/50 rounded space-y-4">
                <span className="text-[10px] font-mono font-bold tracking-wider text-neutral-600 block uppercase">🖼️ FOTO PRODUK INDEPENDEN (URL GAMBAR)</span>
                
                <div className="space-y-2.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-neutral-500 font-semibold font-mono">GAMBAR UTAMA (DEPAN)</span>
                      <button
                        type="button"
                        onClick={() => handleLoadSamplePhoto(1)}
                        className="text-[9px] font-mono text-indigo-500 hover:underline cursor-pointer"
                      >
                        Pasang Foto Premium Acak
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={prodImg1}
                      onChange={(e) => setProdImg1(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-mono text-[10px]"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-neutral-500 font-semibold font-mono">GAMBAR CADANGAN (BELAKANG / DETAIL)</span>
                      <button
                        type="button"
                        onClick={() => handleLoadSamplePhoto(2)}
                        className="text-[9px] font-mono text-indigo-500 hover:underline cursor-pointer"
                      >
                        Pasang Foto Premium Acak
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/photo-..."
                      value={prodImg2}
                      onChange={(e) => setProdImg2(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-mono text-[10px]"
                    />
                  </div>
                </div>
              </div>

              {/* Sizes checkboxes */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">PILIH PILIHAN UKURAN (SIZE)</label>
                <div className="flex flex-wrap gap-2">
                  {ALL_SIZE_OPTIONS.map((sz) => {
                    const isActive = prodSizes.includes(sz);
                    return (
                      <button
                        type="button"
                        key={sz}
                        onClick={() => handleSizeToggle(sz)}
                        className={`px-3 py-1.5 border rounded-sm text-xs font-mono font-bold transition-all cursor-pointer ${
                          isActive 
                            ? 'bg-indigo-600 text-white border-indigo-600' 
                            : 'bg-white dark:bg-[#0B0E14] border-neutral-200 text-neutral-400 hover:border-neutral-300'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stock configurators */}
              {prodSizes.length > 0 && (
                <div className="p-3 bg-indigo-50/20 border border-indigo-500/10 rounded space-y-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-400 block tracking-wider uppercase">📦 ATUR JUMLAH STOK PER UKURAN TERPILIH</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {prodSizes.map((sz) => (
                      <div key={sz} className="flex flex-col gap-1 bg-white dark:bg-[#161B22] p-2 border border-neutral-100 rounded">
                        <span className="text-[10px] font-mono font-bold text-neutral-500 block">Size {sz}:</span>
                        <input
                          type="number"
                          min={0}
                          value={prodStock[sz] !== undefined ? prodStock[sz] : 10}
                          onChange={(e) => handleStockChange(sz, e.target.value)}
                          className="w-full px-2 py-0.5 border border-neutral-200 font-mono text-center text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-lists information config */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">VARIAN WARNA (PISAH DENGAN KOMA)</label>
                  <input
                    type="text"
                    placeholder="Hitam, Sand Beige, Charcoal"
                    value={prodColors}
                    onChange={(e) => setProdColors(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">TAGS/LABEL PROMOSI (PISAH DENGAN KOMA)</label>
                  <input
                    type="text"
                    placeholder="Limited Drop, Best Seller, Diskon 20%"
                    value={prodTags}
                    onChange={(e) => setProdTags(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Bullet details bullet point additions */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-500 block">SPESIFIKASI BULLET DETAILS (SATU BARIS SATU DETAIL)</label>
                <textarea
                  rows={4}
                  placeholder="Ketik detail spesifikasi bahan/garansi, baris baru untuk bullet point baru."
                  value={prodDetailsInput}
                  onChange={(e) => setProdDetailsInput(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded border border-neutral-200 focus:outline-none focus:border-indigo-500 font-sans font-medium"
                />
              </div>

              {/* Buttons triggers */}
              <div className="flex items-center justify-end gap-3 pt-3">
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-mono text-xs font-bold rounded-sm cursor-pointer"
                  >
                    BATAL
                  </button>
                )}
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs uppercase font-extrabold tracking-widest rounded-sm transition-all focus:outline-none shadow cursor-pointer flex items-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  {editingId ? 'PERBARUI PRODUK' : 'TAMBAHKAN KE KATALOG'}
                </button>
              </div>

            </form>
          </div>

        </div>

        {/* --- RIGHT HAND SIDE: PRODUCT INVENTORY LIST --- */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-neutral-150 rounded-lg bg-white dark:bg-[#161B22] p-5.5 space-y-5 shadow-sm">
            <h3 className="font-mono font-bold text-xs uppercase tracking-widest text-neutral-800 dark:text-[#F0F6FC]">
              Daftar Produk Aktif ({products.length})
            </h3>
            <p className="text-[11px] text-neutral-500 -mt-2 leading-relaxed">Ketuk <strong>Edit</strong> untuk memuat data ke form kiri, atau ketuk <strong>Hapus</strong> untuk mengeluarkan pakaian dari display galeri toko.</p>

            <div className="divide-y divide-neutral-100 dark:divide-[#30363D] overflow-y-auto max-h-[720px] no-scrollbar pr-1 space-y-3.5">
              {products.map((prod) => (
                <div key={prod.id} className="pt-3.5 first:pt-0 flex items-start gap-3 justify-between" id={`admin-list-${prod.id}`}>
                  
                  {/* Visual product info */}
                  <div className="flex gap-3">
                    <div className="w-11 h-14 rounded-sm bg-neutral-100 dark:bg-[#0B0E14] overflow-hidden flex-shrink-0 border border-neutral-200/40">
                      <img 
                        src={prod.images[0]} 
                        alt="" 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-bold text-neutral-800 dark:text-[#F0F6FC] block leading-snug line-clamp-2">{prod.name}</span>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-indigo-500 font-mono">
                          Rp {prod.price.toLocaleString('id-ID')}
                        </span>
                        {prod.compareAtPrice && (
                          <span className="text-[9px] line-through text-neutral-400 font-mono">
                            Rp {prod.compareAtPrice.toLocaleString('id-ID')}
                          </span>
                        )}
                      </div>

                      <span className="inline-block text-[9px] px-1.5 py-0.5 rounded-sm bg-neutral-100 dark:bg-[#0B0E14] text-neutral-500 font-mono">
                        {prod.category}
                      </span>

                      {/* Display small stock summaries */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {Object.entries(prod.stock || {}).map(([sz, count]) => (
                          <span 
                            key={sz} 
                            className={`text-[8px] font-mono px-1 py-0.2 rounded-xs border uppercase ${
                              count === 0 
                                ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                                : count < 3 
                                ? 'bg-amber-500/10 text-amber-500 border-amber-500/20 font-bold' 
                                : 'bg-neutral-50 dark:bg-[#0B0E14] text-neutral-400 border-neutral-150'
                            }`}
                          >
                            {sz}:{count}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Settings columns */}
                  <div className="flex flex-col gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => handleStartEdit(prod)}
                      className="p-1 px-2.5 rounded-sm bg-indigo-50 dark:bg-indigo-950/20 hover:bg-indigo-500/20 text-indigo-500 dark:text-indigo-400 font-mono text-[9px] font-bold tracking-wider uppercase transition-all duration-150 flex items-center gap-1 cursor-pointer border border-indigo-500/20"
                    >
                      <Edit className="w-2.5 h-2.5" />
                      EDIT
                    </button>
                    
                    <button
                      onClick={() => handleDeleteProduct(prod.id, prod.name)}
                      className="p-1 px-2.5 rounded-sm hover:bg-red-500/10 text-neutral-400 hover:text-red-500 font-mono text-[9px] tracking-wider uppercase transition-all duration-150 flex items-center gap-1 cursor-pointer border border-transparent hover:border-red-500/20"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                      HAPUS
                    </button>
                  </div>

                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-neutral-100 dark:border-[#30363D] flex items-center justify-between text-[10px] text-neutral-400">
              <span>Total item di Display: {products.length} Pilihan</span>
              <span className="font-mono">SAE SECURITY ENGINE</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
