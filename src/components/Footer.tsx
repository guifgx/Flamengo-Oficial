import React from 'react';
import { Share2, Video, Camera, Shield, Landmark, Car, Award } from 'lucide-react';

interface FooterProps {
  onTabChange: (tabId: string) => void;
  onSocioClick: () => void;
}

export default function Footer({ onTabChange, onSocioClick }: FooterProps) {
  const handleLinkClick = (name: string, isTab: boolean = false, tabId: string = '') => {
    if (isTab && tabId) {
      onTabChange(tabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      alert(`Você clicou em "${name}". No portal de demonstração, este link simula o acesso às informações institucionais oficiais.`);
    }
  };

  return (
    <footer className="w-full bg-surface-container-highest dark:bg-inverse-surface border-t border-surface-container-highest mt-12 py-12 px-6 md:px-12">
      <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
        
        {/* Brand Column */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <button 
            onClick={() => handleLinkClick('Home', true, 'home')}
            className="text-left font-display text-3xl uppercase tracking-tighter text-primary dark:text-primary-fixed focus:outline-none"
          >
            Flamengo Oficial
          </button>
          <p className="font-sans text-secondary dark:text-secondary-fixed-dim text-sm leading-relaxed max-w-sm">
            Clube de Regatas do Flamengo. Mais que um clube, uma nação de mais de 42 milhões de corações rubro-negros vibrando em uma única sintonia.
          </p>
        </div>

        {/* Links Column 1: Clube */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="font-sans font-bold uppercase text-xs text-primary dark:text-primary-fixed tracking-wider">
            Clube
          </span>
          <nav className="flex flex-col gap-2">
            <button 
              onClick={() => handleLinkClick('Sobre o Flamengo')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Sobre o Flamengo
            </button>
            <button 
              onClick={() => handleLinkClick('Ninho do Urubu')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Ninho do Urubu
            </button>
            <button 
              onClick={() => handleLinkClick('Gávea')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Gávea
            </button>
            <button 
              onClick={() => handleLinkClick('Elenco', true, 'elenco')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Jogadores
            </button>
            <button 
              onClick={() => handleLinkClick('Títulos', true, 'titulos')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Galeria de Troféus
            </button>
          </nav>
        </div>

        {/* Links Column 2: Suporte */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="font-sans font-bold uppercase text-xs text-primary dark:text-primary-fixed tracking-wider">
            Suporte
          </span>
          <nav className="flex flex-col gap-2">
            <button 
              onClick={() => handleLinkClick('Privacidade')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Privacidade
            </button>
            <button 
              onClick={() => handleLinkClick('Termos de Uso')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Termos de Uso
            </button>
            <button 
              onClick={() => handleLinkClick('Fale Conosco')}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans transition-all"
            >
              Contato
            </button>
            <button 
              onClick={onSocioClick}
              className="text-left text-on-secondary-container dark:text-on-tertiary-container hover:text-primary text-sm font-sans font-bold transition-all"
            >
              Seja Sócio
            </button>
          </nav>
        </div>

        {/* Links Column 3: Redes Sociais */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <span className="font-sans font-bold uppercase text-xs text-primary dark:text-primary-fixed tracking-wider">
            Conecte-se com a Nação
          </span>
          <div className="flex gap-3">
            <button 
              onClick={() => handleLinkClick('Compartilhar')}
              className="w-10 h-10 rounded-full bg-on-background dark:bg-surface-container text-white dark:text-on-background flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"
              title="Compartilhar"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleLinkClick('FlaTV')}
              className="w-10 h-10 rounded-full bg-on-background dark:bg-surface-container text-white dark:text-on-background flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"
              title="FlaTV"
            >
              <Video className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleLinkClick('Fotos Oficiais')}
              className="w-10 h-10 rounded-full bg-on-background dark:bg-surface-container text-white dark:text-on-background flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"
              title="Fotos Oficiais"
            >
              <Camera className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-secondary dark:text-secondary-fixed-dim">
            Siga as contas oficiais do Mengão e fique por dentro dos bastidores do Ninho.
          </p>
        </div>
      </div>

      {/* Sponsors & Bottom Section */}
      <div className="max-w-[1280px] mx-auto w-full pt-6 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-sans text-sm text-secondary">
            © {new Date().getFullYear()} Clube de Regatas do Flamengo. Todos os direitos reservados.
          </p>
          <p className="text-[11px] text-secondary/60 mt-1">
            Desenvolvido para demonstração e fidelidade de design em React & Tailwind CSS.
          </p>
        </div>

        {/* Patrocinadores Mockups */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <span className="font-sans font-bold text-xs uppercase text-secondary tracking-wider">
            Patrocinadores:
          </span>
          <div className="flex gap-4 text-secondary/50 dark:text-secondary-fixed-dim/50">
            <div className="flex items-center gap-1" title="Segurança">
              <Shield className="w-5 h-5 hover:text-primary transition-colors" />
            </div>
            <div className="flex items-center gap-1" title="Patrocínio Financeiro">
              <Landmark className="w-5 h-5 hover:text-primary transition-colors" />
            </div>
            <div className="flex items-center gap-1" title="Logística Automotiva">
              <Car className="w-5 h-5 hover:text-primary transition-colors" />
            </div>
            <div className="flex items-center gap-1" title="Fornecedor de Elite">
              <Award className="w-5 h-5 hover:text-primary transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
