import React, { useEffect, useState } from 'react';
import { X, Copy, QrCode, AlertTriangle } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, url }) => {
  const [qrUrl, setQrUrl] = useState('');
  const [displayUrl, setDisplayUrl] = useState('');
  const [isLocalhost, setIsLocalhost] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Ensure we have a valid URL, defaulting to window location if prop is empty
      const targetUrl = url || window.location.href;
      setDisplayUrl(targetUrl);
      
      // Check if running locally which causes issues for external scanning
      const isLocal = targetUrl.includes('localhost') || 
                     targetUrl.includes('127.0.0.1') || 
                     targetUrl.startsWith('file:');
      setIsLocalhost(isLocal);

      // Generate QR Code using QuickChart API for better reliability
      // ecLevel=M gives decent error correction
      const encodedUrl = encodeURIComponent(targetUrl);
      setQrUrl(`https://quickchart.io/qr?text=${encodedUrl}&size=300&margin=1&ecLevel=M&dark=0f172a&light=ffffff`);
    }
  }, [isOpen, url]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(displayUrl);
    const btn = document.getElementById('copy-btn');
    if (btn) {
        const originalContent = btn.innerHTML;
        btn.innerHTML = '<span class="flex items-center gap-2">Copiado!</span>';
        btn.classList.remove('bg-slate-900');
        btn.classList.add('bg-green-600');
        
        setTimeout(() => {
            btn.innerHTML = originalContent;
            btn.classList.remove('bg-green-600');
            btn.classList.add('bg-slate-900');
        }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden relative transform transition-all scale-100"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="p-6 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3">
            <QrCode size={24} />
          </div>
          
          <h3 className="text-lg font-bold text-slate-900">Compartilhar App</h3>
          <p className="text-slate-500 text-sm mb-5">
            Aponte a câmera para abrir
          </p>

          <div className="bg-white p-2 rounded-xl border-2 border-slate-100 mb-5 shadow-sm relative">
            {qrUrl ? (
                <img 
                  src={qrUrl} 
                  alt="QR Code" 
                  className="w-48 h-48 object-contain"
                  loading="eager"
                />
             ) : (
               <div className="w-48 h-48 bg-slate-50 flex items-center justify-center text-slate-300">...</div>
             )}
          </div>

          {isLocalhost && (
            <div className="mb-4 p-3 bg-amber-50 border border-amber-100 rounded-lg text-left flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <p className="text-xs text-amber-800 leading-tight">
                <strong>Atenção:</strong> Você está usando uma rede local (localhost). O QR Code pode não funcionar em outros celulares se não estiverem na mesma rede.
              </p>
            </div>
          )}

          <div className="w-full space-y-3">
             <button
              id="copy-btn"
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-semibold py-3 rounded-xl hover:bg-slate-800 active:scale-[0.98] transition-all shadow-md"
            >
              <Copy size={18} />
              Copiar Link
            </button>
            
            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-center">
               <p className="text-[10px] text-slate-500 font-mono break-all line-clamp-2 leading-tight select-all">
                {displayUrl}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};