import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, X, MessageSquare, AlertCircle, ShoppingCart } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface AIStylistProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
}

export default function AIStylist({
  isOpen,
  onClose,
  onSelectProduct,
}: AIStylistProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Halo Sobat SAE! 👋 Saya **Sae-Stylist**, asisten fesyen cerdas milikmu dari SAECLOTH.\n\nButuh paduan kemeja, celana cargo, pilihan aksesoris topi, atau bingung mencari ukuran fitting pakaian yang paling pas dengan tinggi dan berat badanmu? Tanyakan saja di sini ya! Saya siap bantu rekomendasikan katalog terbaik!'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Quick prompt starters
  const starterChips = [
    { text: 'Ukuran pas tinggi 172cm berat 68kg?', label: '📐 Hitung Ukuranku' },
    { text: 'Rekomendasi paduan streetwear lokal', label: '🔥 Streetwear Look' },
    { text: 'Detail bahan Kaos Heavyweight Tee', label: '👕 Kualitas Bahan' },
    { text: 'Produk apa saja yang masih ada stok S/M?', label: '📦 Cek Stok' }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorText('');
    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history: messages
        })
      });

      if (!response.ok) {
        throw new Error('Gagal menghubungi asisten stylist.');
      }

      const data = await response.json();
      const botMsg: ChatMessage = { role: 'model', text: data.text };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorText('Waktu respon habis atau server sibuk. Silakan coba kirim ulang pesan.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  // Safe and beautiful custom Markdown-to-JSX parsing helper
  const parseMarkdownText = (rawText: string) => {
    const lines = rawText.split('\n');
    return lines.map((line, lineIdx) => {
      // Check for bullet lists
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const cleanContent = line.trim().substring(2);
        return (
          <li key={lineIdx} className="ml-4 list-disc text-xs text-[#8B949E] my-1 leading-relaxed font-sans">
            {formatBoldText(cleanContent)}
          </li>
        );
      }

      // Check for headings
      if (line.startsWith('### ')) {
        return (
          <h5 key={lineIdx} className="text-[10px] font-bold font-mono tracking-wider text-indigo-400 mt-3 mb-1.5 uppercase">
            {formatBoldText(line.substring(4))}
          </h5>
        );
      }
      if (line.startsWith('## ') || line.startsWith('# ')) {
        return (
          <h4 key={lineIdx} className="text-xs font-bold font-mono text-[#F0F6FC] tracking-wider mt-4 mb-2 uppercase">
            {formatBoldText(line.substring(3))}
          </h4>
        );
      }

      // Standard line with potential **bold** markup
      return (
        <p key={lineIdx} className="text-xs text-[#8B949E] leading-relaxed my-1.5 font-sans">
          {formatBoldText(line)}
        </p>
      );
    });
  };

  // Helper to format text with bold ** markup
  const formatBoldText = (text: string) => {
    const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        // This is a matched bold expression
        const lowerPart = part.toLowerCase();
        
        // Dynamic product clicking links integration!
        if (lowerPart.includes('tee') || lowerPart.includes('heavyweight')) {
          return (
            <button key={index} onClick={() => onSelectProduct('sae-oversized-tee')} className="font-bold text-indigo-400 hover:text-indigo-300 hover:underline inline cursor-pointer text-left font-mono text-[11px] focus:outline-none">
              {part}
            </button>
          );
        } else if (lowerPart.includes('cargo') || lowerPart.includes('pants')) {
          return (
            <button key={index} onClick={() => onSelectProduct('sae-utility-cargo')} className="font-bold text-indigo-400 hover:text-indigo-300 hover:underline inline cursor-pointer text-left font-mono text-[11px] focus:outline-none">
              {part}
            </button>
          );
        } else if (lowerPart.includes('camp') || lowerPart.includes('linen') || lowerPart.includes('collar')) {
          return (
            <button key={index} onClick={() => onSelectProduct('sae-camp-collar')} className="font-bold text-indigo-400 hover:text-indigo-300 hover:underline inline cursor-pointer text-left font-mono text-[11px] focus:outline-none">
              {part}
            </button>
          );
        } else if (lowerPart.includes('jacket') || lowerPart.includes('chore')) {
          return (
            <button key={index} onClick={() => onSelectProduct('sae-canvas-jacket')} className="font-bold text-indigo-400 hover:text-indigo-300 hover:underline inline cursor-pointer text-left font-mono text-[11px] focus:outline-none">
              {part}
            </button>
          );
        } else if (lowerPart.includes('cap') || lowerPart.includes('corduroy')) {
          return (
            <button key={index} onClick={() => onSelectProduct('sae-corduroy-cap')} className="font-bold text-indigo-400 hover:text-indigo-300 hover:underline inline cursor-pointer text-left font-mono text-[11px] focus:outline-none">
              {part}
            </button>
          );
        } else if (lowerPart.includes('tote') || lowerPart.includes('bag') || lowerPart.includes('canvas utility')) {
          return (
            <button key={index} onClick={() => onSelectProduct('sae-canvas-tote')} className="font-bold text-indigo-400 hover:text-indigo-300 hover:underline inline cursor-pointer text-left font-mono text-[11px] focus:outline-none">
              {part}
            </button>
          );
        } else if (lowerPart.includes('pleated') || lowerPart.includes('smart')) {
          return (
            <button key={index} onClick={() => onSelectProduct('sae-pleated-pants')} className="font-bold text-indigo-400 hover:text-indigo-300 hover:underline inline cursor-pointer text-left font-mono text-[11px] focus:outline-none">
              {part}
            </button>
          );
        }

        return <strong key={index} className="font-bold text-[#F0F6FC] font-mono pr-0.5">{part}</strong>;
      }
      return part;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md bg-[#0D1117] rounded-sm shadow-2xl border border-[#30363D] flex flex-col h-[520px] animate-fadeIn" id="sae-ai-stylist-panel">
      {/* Header panel */}
      <div className="p-3.5 bg-[#161B22] font-mono text-white rounded-t-sm flex items-center justify-between border-b border-[#30363D]">
        <div className="flex items-center gap-2.5">
          <div className="bg-indigo-600/20 p-1.5 border border-indigo-500/30 rounded-sm text-indigo-400">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-[#F0F6FC] flex items-center gap-1.5">
              STYL_CORE_ASST_AI
            </h3>
            <span className="text-[9px] text-[#8B949E] font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              PORT_ACTIVE // MODE_SECURE
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-[#8B949E] hover:text-[#F0F6FC] p-1 rounded hover:bg-[#161B22] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages block viewport */}
      <div className="flex-grow p-4 overflow-y-auto bg-[#0B0E14] space-y-4 no-scrollbar">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
          >
            <div
              className={`max-w-[85%] rounded-sm p-3 border ${
                msg.role === 'user'
                  ? 'bg-indigo-600/10 border-indigo-500/30 text-[#F0F6FC] rounded-tr-none'
                  : 'bg-[#161B22] border-[#30363D] text-[#8B949E] rounded-tl-none'
              }`}
            >
              <div className="space-y-1">
                {msg.role === 'user' ? (
                  <p className="text-xs text-[#F0F6FC] leading-relaxed break-words font-mono">{msg.text}</p>
                ) : (
                  <div>{parseMarkdownText(msg.text)}</div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Loading/Typing animation */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[#161B22] border border-[#30363D] rounded-sm rounded-tl-none p-3 max-w-[85%] flex items-center gap-2.5 text-[#8B949E]">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-100"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-200"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-300"></span>
              </div>
              <span className="text-[10px] font-mono tracking-wide">STYL_SYS is computing recommended options...</span>
            </div>
          </div>
        )}

        {/* Error notification alert */}
        {errorText && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-2.5 rounded-sm text-xs flex items-center gap-2 font-mono">
            <AlertCircle className="w-3.5 h-3.5 text-red-400" />
            <span>{errorText}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Prompt Starter Pills Area */}
      <div className="p-2 border-t border-[#30363D] bg-[#161B22] overflow-x-auto flex gap-1.5 no-scrollbar flex-shrink-0">
        {starterChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip.text)}
            className="flex-shrink-0 bg-[#0B0E14] hover:bg-indigo-500/10 text-[#8B949E] hover:text-indigo-400 font-mono font-medium px-2.5 py-1.5 rounded-sm text-[9px] tracking-wider transition-all border border-[#30363D] hover:border-indigo-500/30 cursor-pointer"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Form send message */}
      <form onSubmit={handleFormSubmit} className="p-2.5 border-t border-[#30363D] bg-[#161B22] flex gap-2 rounded-b-sm flex-shrink-0">
        <input
          type="text"
          placeholder="Tanya rekomendasi ukuran, koleksi, atau style..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="flex-grow px-3 py-1.5 border border-[#30363D] rounded-sm text-xs bg-[#0B0E14] text-[#F0F6FC] placeholder:text-[#8B949E]/40 focus:outline-none focus:border-indigo-500 font-mono"
          disabled={isLoading}
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-sm px-3 flex items-center justify-center transition-colors cursor-pointer"
          disabled={isLoading}
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
