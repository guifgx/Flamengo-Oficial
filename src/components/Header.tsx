import React, { useState } from 'react';
import { Menu, X, Search, User, Star } from 'lucide-react';
import { FLAMENGO_LOGO } from '../data';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSearchClick: () => void;
  onLoginClick: () => void;
  onSocioClick: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  onSearchClick,
  onLoginClick,
  onSocioClick,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'elenco', label: 'Elenco' },
    { id: 'tabelas', label: 'Tabelas' },
    { id: 'titulos', label: 'Títulos' },
    { id: 'ingressos', label: 'Ingressos' },
    { id: 'loja', label: 'Loja' },
    { id: 'socio', label: 'Sócio' },
  ];

  const handleTabChange = (tabId: string) => {
    if (tabId === 'ingressos' || tabId === 'loja') {
      // Trigger a visual warning or action inside the app
      alert(`Você clicou em "${tabId.toUpperCase()}". Esta seção é demonstrativa e simula a integração de ingressos/e-commerce da Nação.`);
      return;
    }
    if (tabId === 'socio') {
      onSocioClick();
      return;
    }
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest shadow-sm h-20 transition-all duration-300">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 h-full flex justify-between items-center">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 group focus:outline-none"
            id="header-logo-btn"
          >
            <img 
              src={FLAMENGO_LOGO} 
              alt="Crest Flamengo" 
              className="w-10 h-10 object-contain group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-2xl uppercase tracking-tighter text-primary group-hover:text-primary-container transition-colors">
              Flamengo Oficial
            </span>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 h-full">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => handleTabChange(item.id)}
                className={`h-full border-b-4 font-sans font-medium uppercase text-sm tracking-wider transition-all cursor-pointer relative px-1 ${
                  isActive
                    ? 'border-primary text-primary font-bold'
                    : 'border-transparent text-secondary hover:text-primary hover:border-outline-variant'
                }`}
              >
                {item.label}
                {item.id === 'socio' && (
                  <span className="absolute -top-1 -right-4 bg-primary text-[8px] text-white px-1 py-0.2 rounded-full font-bold animate-pulse">
                    Nação
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Search, Account, Mobile Menu Trigger */}
        <div className="flex items-center gap-4">
          <button 
            id="search-btn-header"
            onClick={onSearchClick}
            className="p-2 text-primary hover:bg-surface-container-low rounded-full transition-all duration-200 cursor-pointer"
            title="Buscar notícias"
          >
            <Search className="w-5 h-5" />
          </button>

          <button 
            id="user-btn-header"
            onClick={onLoginClick}
            className="p-2 text-primary hover:bg-surface-container-low rounded-full transition-all duration-200 cursor-pointer"
            title="Minha Conta"
          >
            <User className="w-5 h-5" />
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-primary hover:bg-surface-container-low rounded-full transition-all cursor-pointer"
            title="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="md:hidden fixed top-20 left-0 w-full bg-surface/98 border-b border-surface-container-highest shadow-xl z-45 animate-fade-in">
          <nav className="flex flex-col p-6 gap-4">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-tab-${item.id}`}
                  onClick={() => handleTabChange(item.id)}
                  className={`w-full text-left py-3 px-4 rounded-lg font-sans font-medium uppercase text-base tracking-wider flex justify-between items-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-primary/10 text-primary font-bold border-l-4 border-primary'
                      : 'text-secondary hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'socio' ? (
                    <Star className="w-4 h-4 text-primary fill-primary" />
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
