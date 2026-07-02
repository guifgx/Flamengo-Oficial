import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X, User, Shield, CreditCard, Sparkles, LogIn, LogOut, Check, ArrowRight, Clock, Star } from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import TablesView from './components/TablesView';
import SquadView from './components/SquadView';
import TrophiesView from './components/TrophiesView';

import { Player, NewsArticle } from './types';
import { SQUAD, NEWS_ARTICLES, FLAMENGO_LOGO } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Search state
  const [showSearchModal, setShowSearchModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<{ players: Player[]; news: NewsArticle[] }>({ players: [], news: [] });

  // Auth/Login State
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [socioTier, setSocioTier] = useState<string>('Bronze');

  // Sócio / Membership State
  const [showSocioModal, setShowSocioModal] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('Manto Ouro');
  const [socioFormStep, setSocioFormStep] = useState<number>(1);
  const [socioRegisterName, setSocioRegisterName] = useState<string>('');
  const [socioRegisterCpf, setSocioRegisterCpf] = useState<string>('');

  // Selected details modals
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  // Time ticker state (UTC time as required in instructions)
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    // Set active ticker time
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync Search results
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({ players: [], news: [] });
      return;
    }
    const query = searchQuery.toLowerCase();
    
    const matchedPlayers = SQUAD.filter(p => p.name.toLowerCase().includes(query) || p.country.toLowerCase().includes(query));
    const matchedNews = NEWS_ARTICLES.filter(n => n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query) || n.category.toLowerCase().includes(query));
    
    setSearchResults({ players: matchedPlayers, news: matchedNews });
  }, [searchQuery]);

  const handleSearchClose = () => {
    setShowSearchModal(false);
    setSearchQuery('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      alert('Por favor, preencha o seu nome de usuário e e-mail.');
      return;
    }
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setEmail('');
    setSocioTier('Bronze');
  };

  const handleSocioRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socioRegisterName.trim() || !socioRegisterCpf.trim()) {
      alert('Por favor, digite seu nome completo e CPF para o cadastro do Manto.');
      return;
    }
    // Simulate register
    setSocioFormStep(3);
    setUsername(socioRegisterName);
    setIsLoggedIn(true);
    setSocioTier(selectedPlan === 'Manto Ouro' ? 'Ouro' : selectedPlan === 'Manto Prata' ? 'Prata' : 'Bronze');
  };

  const handleSocioModalClose = () => {
    setShowSocioModal(false);
    setSocioFormStep(1);
    setSocioRegisterName('');
    setSocioRegisterCpf('');
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col justify-between">
      
      {/* Dynamic top ticker bar */}
      <div className="bg-on-background text-white text-xs py-2 px-4 md:px-12 flex justify-between items-center z-50 relative border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
          <span className="font-sans font-medium uppercase tracking-wider text-white/80">Canal de Ingressos Aberto</span>
        </div>
        <div className="flex items-center gap-3 text-white/70 font-mono text-[11px]">
          <Clock className="w-3.5 h-3.5 text-primary" />
          <span>UTC: {new Date().toISOString().slice(0, 10)} {currentTime}</span>
        </div>
      </div>

      {/* Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onSearchClick={() => setShowSearchModal(true)}
        onLoginClick={() => setShowLoginModal(true)}
        onSocioClick={() => {
          setSelectedPlan('Manto Ouro');
          setShowSocioModal(true);
        }}
      />

      {/* Main Container */}
      <main className="pt-20 flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-12 pb-12">
        <AnimatePresence mode="wait">
          
          {activeTab === 'home' && (
            <HomeView 
              key="home-view"
              onSocioClick={() => {
                setSelectedPlan('Manto Ouro');
                setShowSocioModal(true);
              }}
              onTicketClick={() => alert('Os ingressos do Brasileirão para o jogo Flamengo vs Palmeiras no Maracanã estão à venda! Assinantes do Manto Sagrado têm 50% de desconto de prioridade.')}
              onNewsClick={(news) => setSelectedNews(news)}
              onViewAllNewsClick={() => {
                alert('Você está visualizando todas as notícias. Role a página principal para conferir o feed completo do Mengão.');
              }}
            />
          )}

          {activeTab === 'elenco' && (
            <SquadView 
              key="squad-view"
              onPlayerClick={(player) => setSelectedPlayer(player)}
            />
          )}

          {activeTab === 'tabelas' && (
            <TablesView 
              key="tables-view"
            />
          )}

          {activeTab === 'titulos' && (
            <TrophiesView 
              key="trophies-view"
            />
          )}

        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer 
        onTabChange={setActiveTab} 
        onSocioClick={() => {
          setSelectedPlan('Manto Ouro');
          setShowSocioModal(true);
        }}
      />

      {/* ================= MODALS & OVERLAYS ================= */}

      {/* 1. News Details Modal */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-55 overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl overflow-hidden max-w-2xl w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-all cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 overflow-hidden relative">
                <img 
                  src={selectedNews.image} 
                  alt={selectedNews.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-4 left-4 bg-primary text-white text-xs font-sans font-bold px-3 py-1 rounded-sm uppercase tracking-wider">
                  {selectedNews.category}
                </span>
              </div>

              <div className="p-6 md:p-8">
                <span className="text-secondary text-xs font-sans">{selectedNews.date} — Por Assessoria Flamengo</span>
                <h3 className="font-display text-2xl uppercase mt-2 mb-4 text-on-surface leading-tight">
                  {selectedNews.title}
                </h3>
                <div className="font-sans text-sm text-secondary leading-relaxed space-y-4">
                  <p>{selectedNews.content}</p>
                  <p>
                    Com esta exibição exemplar, o Flamengo reafirma seu compromisso de liderança no esporte nacional, mobilizando milhares de corações e provando, rodada após rodada, que a união entre a comissão técnica e a Nação Rubro-Negra é o combustível principal para a conquista da América e do Brasil.
                  </p>
                  <p className="font-semibold text-primary">
                    #IssoAquiÉFlamengo #MantoSagrado #NaçãoRubroNegra
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Player Details Modal */}
      <AnimatePresence>
        {selectedPlayer && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-55">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl overflow-hidden max-w-lg w-full shadow-2xl relative flex flex-col"
            >
              <button 
                onClick={() => setSelectedPlayer(null)}
                className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-all cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Player Header Background */}
              <div className="bg-gradient-to-br from-primary to-primary-container p-8 text-white flex items-center gap-6 relative overflow-hidden">
                <div className="absolute right-0 bottom-0 text-white/5 font-display text-[150px] leading-none translate-y-12 select-none">
                  {selectedPlayer.number}
                </div>
                
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-md bg-white relative z-10">
                  <img 
                    src={selectedPlayer.image} 
                    alt={selectedPlayer.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="relative z-10">
                  <span className="text-[10px] bg-white text-primary font-sans font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Camisa {selectedPlayer.number}
                  </span>
                  <h3 className="font-display text-2xl uppercase mt-1 leading-none">{selectedPlayer.name}</h3>
                  <p className="font-sans text-xs text-white/80 mt-1 uppercase tracking-wider font-semibold">
                    Origem: {selectedPlayer.country}
                  </p>
                </div>
              </div>

              {/* Player Body Details */}
              <div className="p-6 md:p-8 flex-1">
                <h4 className="font-display text-sm uppercase text-secondary tracking-wider mb-4">Estatísticas do Atleta (Temporada)</h4>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-surface-container-low p-4 rounded-lg shadow-sm">
                    <p className="text-[10px] text-secondary uppercase font-bold font-sans tracking-wide">Posição</p>
                    <p className="font-sans text-sm text-on-surface font-semibold capitalize mt-1">
                      {selectedPlayer.position === 'goalkeeper' ? 'Goleiro' : selectedPlayer.position === 'defender' ? 'Zagueiro' : selectedPlayer.position === 'midfielder' ? 'Meio-Campista' : 'Atacante'}
                    </p>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded-lg shadow-sm">
                    <p className="text-[10px] text-secondary uppercase font-bold font-sans tracking-wide">Status Destaque</p>
                    <p className="font-sans text-sm text-primary font-bold mt-1">
                      {selectedPlayer.stats?.value || 'Titular do Elenco'}
                    </p>
                  </div>
                </div>

                <div className="font-sans text-xs text-secondary leading-relaxed bg-surface-container-lowest border border-surface-container-highest p-4 rounded-lg">
                  <p className="font-semibold text-on-surface mb-1 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-primary" />
                    Compromisso Rubro-Negro:
                  </p>
                  Jogador focado na conquista dos torneios nacionais e da América, sob as diretrizes táticas estabelecidas no Ninho do Urubu, honrando com maestria a camisa vermelha e preta.
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Search Modal */}
      <AnimatePresence>
        {showSearchModal && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-start justify-center p-4 pt-16 z-55">
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="bg-white rounded-xl overflow-hidden max-w-xl w-full shadow-2xl"
            >
              <div className="p-4 border-b border-surface-container-highest flex items-center justify-between gap-3">
                <Search className="w-5 h-5 text-secondary flex-shrink-0" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar jogadores, posições, notícias do Mengão..."
                  className="w-full bg-transparent border-none text-on-surface font-sans placeholder-secondary/60 focus:outline-none"
                  autoFocus
                />
                <button 
                  onClick={handleSearchClose}
                  className="p-1.5 hover:bg-surface-container rounded-full text-secondary hover:text-primary transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Results Display */}
              <div className="max-h-[350px] overflow-y-auto p-4">
                {searchQuery.trim() === '' ? (
                  <div className="text-center py-8 text-secondary font-sans text-xs">
                    Digite algo para começar a buscar no banco de dados oficial do Flamengo.
                  </div>
                ) : (searchResults.players.length === 0 && searchResults.news.length === 0) ? (
                  <div className="text-center py-8 text-secondary font-sans text-xs">
                    Nenhum resultado encontrado para "{searchQuery}". Tente buscar por "Pedro", "Notícia", "Manto" ou "Goleiro".
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Players matched */}
                    {searchResults.players.length > 0 && (
                      <div>
                        <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-primary mb-2">Jogadores Encontrados ({searchResults.players.length})</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {searchResults.players.map(p => (
                            <button
                              key={p.id}
                              onClick={() => {
                                setSelectedPlayer(p);
                                handleSearchClose();
                              }}
                              className="w-full text-left p-2.5 rounded-lg hover:bg-surface-container-low transition-all border border-surface-container-low flex items-center justify-between cursor-pointer"
                            >
                              <div className="flex items-center gap-3">
                                <img src={p.image} alt={p.name} className="w-10 h-10 rounded-full object-cover border border-primary/20" referrerPolicy="no-referrer" />
                                <div>
                                  <span className="font-display text-sm text-on-surface uppercase">{p.name}</span>
                                  <span className="text-[10px] text-secondary font-sans block uppercase">Camisa {p.number} — {p.country}</span>
                                </div>
                              </div>
                              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-sans uppercase font-bold">Ver perfil</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* News matched */}
                    {searchResults.news.length > 0 && (
                      <div>
                        <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-primary mb-2">Notícias Relacionadas ({searchResults.news.length})</h4>
                        <div className="space-y-2">
                          {searchResults.news.map(n => (
                            <button
                              key={n.id}
                              onClick={() => {
                                setSelectedNews(n);
                                handleSearchClose();
                              }}
                              className="w-full text-left p-2.5 rounded-lg hover:bg-surface-container-low transition-all border border-surface-container-low flex flex-col gap-1 cursor-pointer"
                            >
                              <span className="text-[10px] text-primary uppercase font-sans font-bold">{n.category} — {n.date}</span>
                              <span className="font-display text-sm text-on-surface uppercase leading-tight line-clamp-1">{n.title}</span>
                              <span className="text-xs text-secondary font-sans line-clamp-1">{n.content}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Auth/Login Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-55">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl overflow-hidden max-w-sm w-full shadow-2xl p-6 md:p-8 relative"
            >
              <button 
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 text-secondary hover:text-primary p-1.5 rounded-full hover:bg-surface-container transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <img src={FLAMENGO_LOGO} alt="CRF" className="w-12 h-12 mx-auto mb-3" referrerPolicy="no-referrer" />
                <h3 className="font-display text-2xl uppercase text-on-surface">Minha Conta</h3>
                <p className="text-secondary text-xs font-sans mt-1">Acesse seu painel do Sócio-Torcedor ou cadastre-se</p>
              </div>

              {isLoggedIn ? (
                // Profile view
                <div className="space-y-4">
                  <div className="bg-surface-container p-4 rounded-xl text-center">
                    <span className="p-3 bg-primary/10 rounded-full text-primary inline-block mb-2">
                      <Star className="w-6 h-6 fill-primary" />
                    </span>
                    <h4 className="font-display text-base text-on-surface uppercase">{username || 'Nação_Torcedor'}</h4>
                    <p className="text-secondary text-xs font-sans">{email || 'flamengo@nacao.com'}</p>
                    <span className="mt-3 inline-block bg-primary text-white text-[10px] font-sans font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Sócio Manto {socioTier}
                    </span>
                  </div>

                  <div className="bg-surface-container-low p-3.5 rounded-lg text-xs font-sans space-y-2.5">
                    <p className="flex justify-between text-secondary">
                      <span>ID da Nação:</span>
                      <span className="font-semibold text-on-surface">#983726</span>
                    </p>
                    <p className="flex justify-between text-secondary">
                      <span>Status da Conta:</span>
                      <span className="text-green-600 font-bold uppercase flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Ativo
                      </span>
                    </p>
                    <p className="flex justify-between text-secondary">
                      <span>Vantagens:</span>
                      <span className="font-semibold text-primary">Prioridade 1 em Ingressos</span>
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full bg-secondary hover:bg-on-background text-white py-3 rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair da Conta
                  </button>
                </div>
              ) : (
                // Login Form
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase font-bold font-sans tracking-wide text-secondary mb-1 block">Nome de Usuário</label>
                    <input 
                      type="text" 
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Ex: Pedro_CRF"
                      className="w-full bg-surface border border-surface-container-highest rounded-lg p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold font-sans tracking-wide text-secondary mb-1 block">E-mail</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ex: pedro@gmail.com"
                      className="w-full bg-surface border border-surface-container-highest rounded-lg p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>

                  <div className="text-[11px] text-secondary font-sans leading-relaxed">
                    Ao fazer login você concorda com o regulamento de prioridade e a segurança do Manto Sagrado da Nação.
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <LogIn className="w-4 h-4" />
                    Entrar na Nação
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. Seja Sócio-Torcedor Subscription Form Modal */}
      <AnimatePresence>
        {showSocioModal && (
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-55">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl overflow-hidden max-w-md w-full shadow-2xl relative flex flex-col"
            >
              <button 
                onClick={handleSocioModalClose}
                className="absolute top-4 right-4 text-secondary hover:text-primary p-1.5 rounded-full hover:bg-surface-container transition-all cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-gradient-to-br from-primary to-primary-container p-6 text-white text-center">
                <img src={FLAMENGO_LOGO} alt="CRF" className="w-10 h-10 mx-auto mb-2" referrerPolicy="no-referrer" />
                <h3 className="font-display text-xl uppercase leading-none">Adesão ao Sócio-Torcedor</h3>
                <p className="font-sans text-xs text-white/80 mt-1">Simulação oficial de planos do maior clube do Brasil</p>
              </div>

              <div className="p-6 overflow-y-auto max-h-[450px]">
                
                {/* Step 1: Choose plan */}
                {socioFormStep === 1 && (
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase font-sans font-bold tracking-wider text-secondary mb-3">Selecione seu plano da Nação:</h4>
                    
                    {/* Plan 1 */}
                    <button
                      onClick={() => setSelectedPlan('Manto Ouro')}
                      className={`w-full p-4 rounded-xl border text-left flex justify-between items-center transition-all ${
                        selectedPlan === 'Manto Ouro' ? 'border-primary bg-primary/5 shadow-sm' : 'border-surface-container-highest bg-white'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] bg-primary text-white font-sans font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">RECOMENDADO</span>
                        <h5 className="font-display text-base uppercase text-on-surface mt-1">Manto Ouro</h5>
                        <p className="font-sans text-xs text-secondary mt-0.5">Prioridade 1 em ingressos + Camisa oficial grátis por ano</p>
                      </div>
                      <span className="font-display text-lg text-primary">R$ 89,90<span className="text-xs font-sans text-secondary block font-normal text-right">/mês</span></span>
                    </button>

                    {/* Plan 2 */}
                    <button
                      onClick={() => setSelectedPlan('Manto Prata')}
                      className={`w-full p-4 rounded-xl border text-left flex justify-between items-center transition-all ${
                        selectedPlan === 'Manto Prata' ? 'border-primary bg-primary/5 shadow-sm' : 'border-surface-container-highest bg-white'
                      }`}
                    >
                      <div>
                        <h5 className="font-display text-base uppercase text-on-surface">Manto Prata</h5>
                        <p className="font-sans text-xs text-secondary mt-0.5">Prioridade 2 em ingressos + Desconto na FlaLoja oficial</p>
                      </div>
                      <span className="font-display text-lg text-on-surface">R$ 49,90<span className="text-xs font-sans text-secondary block font-normal text-right">/mês</span></span>
                    </button>

                    {/* Plan 3 */}
                    <button
                      onClick={() => setSelectedPlan('Manto Bronze')}
                      className={`w-full p-4 rounded-xl border text-left flex justify-between items-center transition-all ${
                        selectedPlan === 'Manto Bronze' ? 'border-primary bg-primary/5 shadow-sm' : 'border-surface-container-highest bg-white'
                      }`}
                    >
                      <div>
                        <h5 className="font-display text-base uppercase text-on-surface">Manto Bronze</h5>
                        <p className="font-sans text-xs text-secondary mt-0.5">Prioridade 3 em ingressos + Desconto na rede de parceiros</p>
                      </div>
                      <span className="font-display text-lg text-on-surface">R$ 29,90<span className="text-xs font-sans text-secondary block font-normal text-right">/mês</span></span>
                    </button>

                    <button
                      onClick={() => setSocioFormStep(2)}
                      className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all mt-6 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <span>Avançar para Cadastro</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Step 2: Information form */}
                {socioFormStep === 2 && (
                  <form onSubmit={handleSocioRegisterSubmit} className="space-y-4">
                    <h4 className="text-xs uppercase font-sans font-bold tracking-wider text-secondary">Dados do Titular:</h4>
                    
                    <div>
                      <label className="text-[10px] uppercase font-bold font-sans tracking-wide text-secondary mb-1 block">Nome Completo</label>
                      <input 
                        type="text" 
                        required
                        value={socioRegisterName}
                        onChange={(e) => setSocioRegisterName(e.target.value)}
                        placeholder="Ex: Pedro Henrique Silva"
                        className="w-full bg-surface border border-surface-container-highest rounded-lg p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold font-sans tracking-wide text-secondary mb-1 block">CPF do Beneficiário</label>
                      <input 
                        type="text" 
                        required
                        value={socioRegisterCpf}
                        onChange={(e) => setSocioRegisterCpf(e.target.value)}
                        placeholder="Ex: 000.000.000-00"
                        className="w-full bg-surface border border-surface-container-highest rounded-lg p-3 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>

                    <div className="bg-surface-container-low p-3 rounded-lg text-[11px] text-secondary font-sans leading-normal">
                      <span className="font-bold text-on-surface block mb-1">Plano Escolhido:</span>
                      Você está aderindo ao plano <strong className="text-primary">{selectedPlan}</strong> pelo valor de simulação respectivo. Não haverá cobrança real.
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setSocioFormStep(1)}
                        className="flex-1 bg-surface-container-highest text-secondary hover:text-primary py-3 rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer border border-surface-container-highest"
                      >
                        Voltar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-primary hover:bg-primary-container text-white py-3 rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
                      >
                        Finalizar Adesão
                      </button>
                    </div>
                  </form>
                )}

                {/* Step 3: Success Confirmation */}
                {socioFormStep === 3 && (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg uppercase text-on-surface">Parabéns, {socioRegisterName}!</h4>
                      <p className="text-secondary text-xs font-sans mt-1">Agora você é oficialmente parte do Manto Sagrado do Flamengo.</p>
                    </div>

                    {/* Virtual card */}
                    <div className="bg-gradient-to-br from-primary to-primary-container p-5 rounded-xl text-white text-left shadow-lg relative overflow-hidden">
                      <div className="absolute right-0 bottom-0 text-white/5 font-display text-8xl leading-none translate-y-6 translate-x-6 select-none">
                        CRF
                      </div>
                      <div className="flex justify-between items-start mb-6">
                        <span className="font-display text-lg tracking-tight">CARTÃO DA NAÇÃO</span>
                        <Shield className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-sans tracking-widest text-white/70">Nome do Titular</p>
                        <p className="font-sans font-bold text-base leading-none">{socioRegisterName}</p>
                      </div>
                      <div className="flex justify-between items-end mt-4">
                        <div>
                          <p className="text-[9px] uppercase font-sans tracking-wider text-white/70">Plano Selecionado</p>
                          <p className="font-sans text-xs font-semibold">{selectedPlan}</p>
                        </div>
                        <span className="text-[10px] bg-white text-primary font-bold px-2 py-0.5 rounded font-sans uppercase">Código Ativo</span>
                      </div>
                    </div>

                    <button
                      onClick={handleSocioModalClose}
                      className="w-full bg-on-background hover:bg-primary text-white py-3.5 rounded-lg font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                    >
                      Ir para Minha Conta
                    </button>
                  </div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Button (FAB) for Sócio-Torcedor */}
      <button 
        id="fab-socio-btn"
        onClick={() => {
          setSelectedPlan('Manto Ouro');
          setShowSocioModal(true);
        }}
        className="fixed bottom-6 right-6 bg-primary text-on-primary p-4 rounded-full shadow-2xl flex items-center gap-2 group hover:pr-6 hover:shadow-primary/30 transition-all z-40 hover:animate-none cursor-pointer animate-bounce duration-1000"
        title="Seja Sócio-Torcedor"
      >
        <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 font-sans font-bold uppercase text-xs tracking-wider">
          Seja Sócio
        </span>
      </button>

    </div>
  );
}
