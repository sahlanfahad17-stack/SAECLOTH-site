import React from 'react';
import { LOOKBOOK_ITEMS, PRODUCTS } from '../data';
import { LookbookItem, Product } from '../types';
import { ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';

interface LookbookProps {
  onSelectProduct: (productId: string) => void;
  onOpenQuickView: (productId: string) => void;
  setCurrentTab: (tab: string) => void;
  products?: Product[];
}

export default function Lookbook({
  onSelectProduct,
  onOpenQuickView,
  setCurrentTab,
  products = PRODUCTS,
}: LookbookProps) {
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16 animate-fadeIn" id="sae-lookbook-section">
      {/* Intro section */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-xs tracking-[0.2em] font-mono uppercase text-indigo-400 font-bold block">
          Editorial Drops
        </span>
        <h2 className="font-sans font-extrabold text-3xl text-[#F0F6FC] tracking-tight">
          SAE // LOOKBOOK // COORDS
        </h2>
        <div className="h-0.5 w-16 bg-indigo-500 mx-auto"></div>
        <p className="text-xs text-[#8B949E] leading-relaxed font-sans mt-2">
          Setiap koleksi dirakit terbatas dengan ketelitian siluet workwear & streetwear timeless. Lihat bagaimana produk kami bersinergi membentuk karakter harianmu.
        </p>
      </div>

      {/* Lookbook interactive grid */}
      <div className="space-y-20">
        {LOOKBOOK_ITEMS.map((look, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div 
              key={look.id} 
              className={`flex flex-col lg:flex-row gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
              id={`lookbook-card-${look.id}`}
            >
              {/* Photo representation */}
              <div className="w-full lg:w-3/5 aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden relative shadow-lg group border border-[#30363D]">
                <img
                  src={look.image}
                  alt={look.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-neutral-900/30 transition-all duration-300" />
                
                {/* Lookbook Banner Floating Tag */}
                <div className="absolute bottom-4 left-4 bg-[#161B22]/90 backdrop-blur-sm px-4 py-2.5 rounded-sm border border-[#30363D]">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-indigo-400 font-bold block">DROP VOLUME</span>
                  <span className="text-xs font-mono font-bold text-[#F0F6FC]">Vol. 01 Edition &bull; 2026</span>
                </div>
              </div>

              {/* Outfit details and shoppable links */}
              <div className="w-full lg:w-2/5 space-y-6 text-left p-2">
                <div className="space-y-2">
                  <span className="text-[10px] tracking-widest font-mono text-indigo-400 font-bold uppercase flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    MATCHING COORDINATE
                  </span>
                  <h3 className="font-sans font-extrabold text-2xl text-[#F0F6FC] tracking-tight leading-none">
                    {look.title}
                  </h3>
                  <p className="text-xs text-[#8B949E] leading-relaxed">
                    "{look.description}"
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#30363D]">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-[#8B949E] font-bold">Produk Dalam Coords Ini:</h4>
                  
                  <div className="space-y-3">
                    {look.activeProducts.map((pId) => {
                      const matchedProd = products.find((p) => p.id === pId);
                      if (!matchedProd) return null;

                      return (
                        <div 
                          key={pId}
                          onClick={() => onOpenQuickView(pId)}
                          className="flex items-center justify-between p-3 rounded-sm border border-[#30363D] hover:border-indigo-500 bg-[#161B22] hover:bg-[#1C212B] transition-all cursor-pointer group shadow-sm"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-12 rounded-sm bg-[#0B0E14] overflow-hidden flex-shrink-0">
                              <img src={matchedProd.images[0]} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <div>
                              <span className="text-xs font-bold text-[#F0F6FC] block group-hover:text-indigo-400 transition-colors line-clamp-1">{matchedProd.name}</span>
                              <span className="text-[10px] text-[#8B949E] font-mono italic block">{matchedProd.category}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-400">
                            <span>Shop Now</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#8B949E] group-hover:text-indigo-400 transition-colors" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setCurrentTab('shop');
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-mono font-bold uppercase tracking-widest rounded-sm transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-2 shadow"
                  >
                    <span>Belanja Semua Koleksi</span>
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
