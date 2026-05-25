import React from 'react';
import { ShoppingBag, Sparkles, Compass, HelpCircle, Info, Menu, X, Sun, Moon, Settings } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  toggleCartOpen: () => void;
  openAIStylist: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  cartCount,
  toggleCartOpen,
  openAIStylist,
  theme,
  toggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'shop', label: 'Shop / Koleksi', icon: ShoppingBag },
    { id: 'lookbook', label: 'Lookbook', icon: Sparkles },
    { id: 'about', label: 'Brand Story', icon: Info },
    { id: 'admin', label: 'Kelola Toko', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-50 w-full" id="sae-navbar-header">
      {/* High-conversion announcement bar */}
      <div className="bg-neutral-950 text-neutral-100 py-2 px-4 text-xs font-mono tracking-wider text-center flex flex-wrap justify-center items-center gap-x-4">
        <span>⚡ LIMITED DROP: SAE WORKWEAR SERIES IS LIVE</span>
        <span className="hidden md:inline font-bold">|</span>
        <span>FREE SHIPPING ON ORDERS OVER RP 300.000 (USE CODE: <span className="text-amber-400 font-bold">FREEONGKIR</span>)</span>
      </div>

      <nav className="border-b border-[#30363D] bg-[#0D1117]/95 backdrop-blur-md px-4 sm:px-6 py-3 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => { setCurrentTab('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="bg-indigo-600 text-white rounded-xs px-2 py-0.5 text-xs font-mono font-bold tracking-widest transition-transform group-hover:scale-105">
              Δ
            </div>
            <span className="font-sans font-extrabold text-sm tracking-widest text-[#F0F6FC] group-hover:text-indigo-400 transition-colors uppercase">
              SAECLOTH // UNIT
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-1.5 text-xs uppercase tracking-widest font-mono font-medium transition-all hover:text-indigo-400 cursor-pointer py-1 ${
                    currentTab === item.id 
                      ? 'text-indigo-400 border-b border-indigo-500 pb-0.5' 
                      : 'text-[#8B949E]'
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  <Icon className="w-3 h-3" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Utilities (AI Assistant + Cart) */}
          <div className="flex items-center gap-3">
            <button
              onClick={openAIStylist}
              className="flex items-center gap-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-sm text-[10px] font-mono font-bold tracking-wide transition-all shadow-sm max-sm:px-2"
              title="Speak with AI Fashion Stylist"
              id="ai-stylist-trigger"
            >
              <Sparkles className="w-3 h-3 text-indigo-300 animate-pulse" />
              <span className="hidden sm:inline">STYL_ASST_AI</span>
              <span className="inline sm:hidden font-mono">AI</span>
            </button>

            {/* Theme Toggle Trigger */}
            <button
              onClick={toggleTheme}
              className="p-2 text-[#C9D1D9] hover:text-[#F0F6FC] hover:bg-[#161B22] border border-[#30363D] rounded-sm transition-all duration-300 cursor-pointer flex items-center justify-center"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              id="theme-toggle-btn"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 stroke-[1.8]" />
              ) : (
                <Sun className="w-4 h-4 stroke-[1.8] text-amber-400" />
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={toggleCartOpen}
              className="relative p-2 text-[#C9D1D9] hover:text-[#F0F6FC] hover:bg-[#161B22] border border-[#30363D] rounded-sm transition-colors cursor-pointer"
              id="cart-navbar-btn"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[9px] font-mono font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center animate-bounce shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#C9D1D9] md:hidden hover:bg-[#161B22] border border-[#30363D] rounded-sm cursor-pointer"
              id="mobile-menu-hamburger"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 border-t border-[#30363D] pt-4 pb-2 animate-fadeIn" id="mobile-menu-panel">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-3 py-2 rounded-sm text-xs font-mono font-medium tracking-wider ${
                      currentTab === item.id
                        ? 'bg-indigo-500/15 text-indigo-400 font-bold border-l-2 border-indigo-500'
                        : 'text-[#8B949E] hover:bg-[#161B22]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAIStylist();
                }}
                className="flex items-center justify-center gap-2 mt-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-sm text-xs font-mono font-bold tracking-wider"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-200 animate-pulse" />
                STYL_ASST_AI_LAUNCH
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
