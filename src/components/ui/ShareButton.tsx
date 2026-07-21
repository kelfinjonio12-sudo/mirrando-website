'use client';

import { useState, useRef, useEffect } from 'react';
import { Share2, Check, Copy, MessageCircle } from 'lucide-react';

interface ShareButtonProps {
  title: string;
  text: string;
  url: string;
}

export default function ShareButton({ title, text, url }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  // Deteksi Web Share API support (client-side only)
  const [isShareSupported, setIsShareSupported] = useState(false);
  useEffect(() => {
    setIsShareSupported(!!(navigator && navigator.share));
  }, []);

  // Tutup dropdown jika klik di luar
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleShare = async () => {
    if (isShareSupported) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
      } catch (error) {
        // Abaikan error "AbortError" (user membatalkan share)
        if (error instanceof Error && error.name !== 'AbortError') {
          console.error('Error sharing:', error);
        }
      }
    } else {
      setIsOpen(!isOpen);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setIsOpen(false);
    }, 2000);
  };

  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={handleShare}
        className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-orange-100 px-6 font-bold text-orange-700 transition-colors hover:bg-orange-200"
      >
        <Share2 className="h-5 w-5" />
        <span>Bagikan</span>
      </button>

      {/* Fallback Dropdown Menu */}
      {isOpen && !isShareSupported && (
        <div className="absolute bottom-full right-0 sm:left-0 sm:right-auto mb-2 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-xl z-10 animate-in fade-in slide-in-from-bottom-2">
          <a
            href={waShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <MessageCircle className="h-4 w-4 text-green-500" />
            WhatsApp
          </a>
          <button
            onClick={handleCopyLink}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            {copied ? (
              <Check className="h-4 w-4 text-orange-500" />
            ) : (
              <Copy className="h-4 w-4 text-gray-400" />
            )}
            {copied ? 'Tersalin!' : 'Salin Tautan'}
          </button>
        </div>
      )}
    </div>
  );
}
