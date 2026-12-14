import { useEffect, useState } from 'react';
import { Share, PlusSquare, X } from 'lucide-react';

export function BannerInstalarIOS() {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isStandalone = ('standalone' in window.navigator && (window.navigator as any).standalone) ||
      window.matchMedia('(display-mode: standalone)').matches;
    const dispensado = sessionStorage.getItem('ios_pwa_dismissed') === '1';

    if (isIOS && !isStandalone && !dispensado) {
      setMostrar(true);
    }
  }, []);

  if (!mostrar) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 z-50 rounded-2xl border border-amber-500/40 bg-slate-900/95 p-3.5 text-slate-100 shadow-2xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs leading-relaxed">
          <p className="font-semibold text-amber-400">Instale o Aprova Direito no seu iPhone</p>
          <p className="mt-1 text-slate-300">
            Toque em <Share className="inline h-3.5 w-3.5 text-sky-400" /> <strong>Compartilhar</strong> na barra do Safari e depois em{' '}
            <PlusSquare className="inline h-3.5 w-3.5 text-amber-400" /> <strong>Adicionar à Tela de Início</strong>.
          </p>
        </div>
        <button
          onClick={() => {
            sessionStorage.setItem('ios_pwa_dismissed', '1');
            setMostrar(false);
          }}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          aria-label="Fechar aviso"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
