import React, { useEffect, useState } from 'react';
import { Download, Smartphone, X, Share, PlusSquare } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const BotaoInstalarApp: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [instalado, setInstalado] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [mostrarModalIOS, setMostrarModalIOS] = useState(false);

  useEffect(() => {
    const emModoApp =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    if (emModoApp) {
      setInstalado(true);
      return;
    }

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setInstalado(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstalar = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setInstalado(true);
        setDeferredPrompt(null);
      }
      return;
    }

    if (isIOS) {
      setMostrarModalIOS(true);
      return;
    }

    alert(
      'Para instalar no PC ou celular: clique no menu do navegador (⋮) ou no ícone de instalação na barra de endereços e escolha "Instalar Aprova Direito".'
    );
  };

  if (instalado) return null;

  return (
    <>
      <button
        type="button"
        onClick={handleInstalar}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#111C33] hover:bg-slate-800 border border-[#E5C158]/50 text-xs text-white transition cursor-pointer"
        title="Instalar Aprova Direito no PC ou Celular"
      >
        <Download className="w-3.5 h-3.5 text-[#E5C158]" />
        <span>Instalar App</span>
      </button>

      {mostrarModalIOS && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="bg-[#111C33] border border-[#E5C158]/40 rounded-2xl max-w-sm w-full p-5 text-slate-100 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-base text-white">
                <Smartphone className="w-5 h-5 text-[#E5C158]" />
                <span>Instalar no iPhone / iPad</span>
              </div>
              <button
                type="button"
                onClick={() => setMostrarModalIOS(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="font-bold text-[#E5C158]">1.</span>
                <span>
                  Toque no botão <strong>Compartilhar</strong>{' '}
                  <Share className="inline w-4 h-4 text-sky-400 mx-0.5" /> na barra inferior do Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-bold text-[#E5C158]">2.</span>
                <span>
                  Role para baixo e toque em <strong>Adicionar à Tela de Início</strong>{' '}
                  <PlusSquare className="inline w-4 h-4 text-[#E5C158] mx-0.5" />.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-bold text-[#E5C158]">3.</span>
                <span>
                  Toque em <strong>Adicionar</strong> no canto superior direito.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setMostrarModalIOS(false)}
              className="w-full py-2.5 rounded-xl bg-[#E5C158] hover:opacity-90 text-[#111C33] font-bold text-sm transition"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
};
