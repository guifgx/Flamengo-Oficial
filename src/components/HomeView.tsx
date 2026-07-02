import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Trophy, Users, ArrowRight, ChevronRight, Smartphone, Star } from 'lucide-react';
import { Match, NewsArticle } from '../types';
import { NEXT_MATCH, NEWS_ARTICLES, HERO_BG, APP_MOBILE_IMAGE } from '../data';

interface HomeViewProps {
  key?: string;
  onSocioClick: () => void;
  onTicketClick: () => void;
  onNewsClick: (article: NewsArticle) => void;
  onViewAllNewsClick: () => void;
}

export default function HomeView({
  onSocioClick,
  onTicketClick,
  onNewsClick,
  onViewAllNewsClick,
}: HomeViewProps) {
  
  // Find featured and regular articles
  const featuredArticle = NEWS_ARTICLES.find(a => a.isFeatured) || NEWS_ARTICLES[0];
  const regularArticles = NEWS_ARTICLES.filter(a => a.id !== featuredArticle.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full flex flex-col"
    >
      {/* 1. Hero Section */}
      <section className="relative h-[550px] md:h-[750px] w-full overflow-hidden flex items-end pb-12">
        {/* Background Image with Dark Linear Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 hover:scale-105"
          style={{ 
            backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%), url(${HERO_BG})` 
          }}
          referrerPolicy="no-referrer"
        />
        
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 md:px-12">
          <div className="max-w-2xl">
            <span className="bg-primary text-on-primary px-3 py-1 font-sans text-xs uppercase font-bold tracking-widest rounded-sm mb-4 inline-block">
              Manto Sagrado
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-white uppercase mb-4 leading-none tracking-tight">
              Isso aqui é Flamengo
            </h1>
            <p className="font-sans text-white/90 text-base md:text-xl mb-8 leading-relaxed max-w-lg">
              Mais que um clube, uma nação de sentimentos. Junte-se aos milhões de rubro-negros e sinta a paixão do maior time do mundo.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                id="hero-socio-btn"
                onClick={onSocioClick}
                className="bg-primary text-on-primary font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-primary-container transition-all active:scale-95 shadow-md cursor-pointer"
              >
                Seja Sócio-Torcedor
              </button>
              <button 
                id="hero-tickets-btn"
                onClick={onTicketClick}
                className="bg-transparent border-2 border-white text-white font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-lg hover:bg-white hover:text-black transition-all active:scale-95 cursor-pointer"
              >
                Comprar Ingressos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Match Widget & Quick Highlights */}
      <section className="bg-white py-12 border-b border-surface-container-highest relative -mt-6 md:-mt-12 z-20 rounded-t-xl shadow-lg">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Match Widget */}
          <div className="lg:col-span-8 bg-surface-container-low p-6 md:p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm border border-outline-variant">
            <div className="flex flex-col text-center md:text-left">
              <span className="text-primary font-sans text-xs uppercase font-bold tracking-wider flex items-center justify-center md:justify-start gap-2">
                <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse"></span>
                Próximo Jogo
              </span>
              <h3 className="font-display text-2xl text-on-surface uppercase mt-1 leading-tight">
                {NEXT_MATCH.competition}
              </h3>
            </div>

            {/* Teams Comparison Row */}
            <div className="flex items-center gap-6 md:gap-10">
              {/* Home Team (Flamengo) */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center p-3 mb-2 shadow-sm border border-outline-variant">
                  <img 
                    className="w-full h-full object-contain" 
                    src={NEXT_MATCH.flamengoLogo} 
                    alt="Flamengo"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-sans font-bold text-on-surface uppercase text-xs tracking-wider text-center">
                  Flamengo
                </span>
              </div>

              {/* VS Divider */}
              <div className="flex flex-col items-center">
                <span className="font-display text-4xl text-primary leading-none">VS</span>
                <span className="font-sans text-xs text-secondary mt-1">{NEXT_MATCH.time}</span>
              </div>

              {/* Away Team */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center p-3 mb-2 shadow-sm border border-outline-variant">
                  <img 
                    className="w-full h-full object-contain" 
                    src={NEXT_MATCH.opponentLogo} 
                    alt={NEXT_MATCH.opponent}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-sans font-bold text-on-surface uppercase text-xs tracking-wider text-center">
                  {NEXT_MATCH.opponent}
                </span>
              </div>
            </div>

            {/* Stadium & Call to Action */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right">
              <div className="flex items-center gap-1.5 text-secondary text-sm font-sans mb-1">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{NEXT_MATCH.date}</span>
              </div>
              <div className="flex items-center gap-1.5 text-secondary text-sm font-sans mb-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{NEXT_MATCH.stadium}</span>
              </div>
              <button 
                id="match-widget-guarantee-tickets"
                onClick={onTicketClick}
                className="text-primary font-sans font-bold text-xs uppercase tracking-wider border-b-2 border-primary hover:text-primary-container hover:border-primary-container transition-all cursor-pointer pb-1"
              >
                Garantir Ingressos
              </button>
            </div>
          </div>

          {/* Quick Highlight Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            {/* Standing Card */}
            <div className="flex-1 bg-on-background text-white p-6 rounded-xl flex items-center justify-between overflow-hidden relative shadow-sm hover:scale-[1.01] transition-transform">
              <div className="relative z-10">
                <p className="font-sans font-bold uppercase text-[10px] text-white/70 tracking-widest">Posição no</p>
                <h4 className="font-display text-4xl leading-none mt-1">1º</h4>
                <p className="font-sans text-sm uppercase tracking-wider mt-1 text-white/90">Brasileirão 2024</p>
              </div>
              <Trophy className="w-16 h-16 text-white opacity-10 absolute -right-2 -bottom-2 rotate-12" />
            </div>

            {/* Supporters Nation Card */}
            <div className="flex-1 bg-primary text-white p-6 rounded-xl flex items-center justify-between overflow-hidden relative shadow-sm hover:scale-[1.01] transition-transform">
              <div className="relative z-10">
                <p className="font-sans font-bold uppercase text-[10px] text-white/70 tracking-widest">Membros da</p>
                <h4 className="font-display text-4xl leading-none mt-1">42M+</h4>
                <p className="font-sans text-sm uppercase tracking-wider mt-1 text-white/90">Nação Rubro-Negra</p>
              </div>
              <Users className="w-16 h-16 text-white opacity-10 absolute -right-2 -bottom-2 rotate-12" />
            </div>
            
          </div>
        </div>
      </section>

      {/* 3. Últimas Notícias Section */}
      <section className="py-16 max-w-[1280px] mx-auto px-4 md:px-12 w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="font-display text-3xl md:text-4xl uppercase text-on-surface leading-tight">
              Últimas Notícias
            </h2>
            <div className="w-20 h-1.5 bg-primary mt-2"></div>
          </div>
          <button 
            id="view-all-news-btn"
            onClick={onViewAllNewsClick}
            className="group flex items-center gap-1 text-primary font-sans font-bold text-xs uppercase tracking-wider hover:text-primary-container transition-all cursor-pointer"
          >
            Ver Todas
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* News Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Featured Large News Card */}
          <article 
            onClick={() => onNewsClick(featuredArticle)}
            className="lg:col-span-2 group relative h-[450px] rounded-xl overflow-hidden shadow-md border border-surface-container-highest cursor-pointer hover:shadow-xl transition-all"
          >
            {/* Image Layer */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ 
                backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%), url(${featuredArticle.image})` 
              }}
              referrerPolicy="no-referrer"
            />
            {/* Content Layer */}
            <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white w-full">
              <span className="bg-primary text-white px-3 py-1 font-sans text-xs uppercase font-bold tracking-wider rounded-sm mb-3 inline-block">
                {featuredArticle.category}
              </span>
              <p className="font-sans text-xs text-white/80 mb-2">{featuredArticle.date}</p>
              <h3 className="font-display text-2xl md:text-3xl uppercase leading-tight mb-3 group-hover:text-primary-fixed transition-colors">
                {featuredArticle.title}
              </h3>
              <p className="font-sans text-sm line-clamp-2 max-w-xl text-white/90">
                {featuredArticle.content}
              </p>
            </div>
          </article>

          {/* Side Column Articles */}
          <div className="flex flex-col gap-6 lg:col-span-1 md:col-span-2">
            {regularArticles.slice(0, 2).map((article) => (
              <article 
                key={article.id}
                onClick={() => onNewsClick(article)}
                className="group bg-white rounded-xl overflow-hidden shadow-sm border border-surface-container-highest hover:shadow-md transition-all flex flex-col h-full cursor-pointer"
              >
                <div className="h-40 overflow-hidden relative">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={article.image} 
                    alt={article.title}
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-primary text-white px-2 py-0.5 font-sans text-[10px] uppercase font-bold tracking-wider rounded-sm">
                    {article.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-sans text-[11px] text-secondary">{article.date}</span>
                    <h4 className="font-display text-lg uppercase text-on-surface leading-tight mt-1 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h4>
                    <p className="font-sans text-xs text-secondary line-clamp-2">
                      {article.content}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-primary font-sans font-bold text-xs uppercase tracking-wider">
                    <span>Ler mais</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>

        {/* Secondary Rows (Articles 3 & 4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {regularArticles.slice(2, 5).map((article) => (
            <article 
              key={article.id}
              onClick={() => onNewsClick(article)}
              className="group bg-white rounded-xl overflow-hidden shadow-sm border border-surface-container-highest hover:shadow-md transition-all flex flex-col cursor-pointer"
            >
              <div className="h-44 overflow-hidden relative">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  src={article.image} 
                  alt={article.title}
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-primary text-white px-2 py-0.5 font-sans text-[10px] uppercase font-bold tracking-wider rounded-sm">
                  {article.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-sans text-[11px] text-secondary">{article.date}</span>
                  <h4 className="font-display text-lg uppercase text-on-surface leading-tight mt-1 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="font-sans text-xs text-secondary line-clamp-2">
                    {article.content}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-primary font-sans font-bold text-xs uppercase tracking-wider">
                  <span>Ler mais</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. App Section Download CTA */}
      <section className="bg-inverse-surface text-white py-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Phone Render */}
          <div className="order-2 md:order-1 flex justify-center">
            <div className="relative">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-110 animate-pulse" />
              <img 
                className="w-full max-w-sm mx-auto relative z-10 transition-transform duration-500 hover:rotate-2 hover:scale-105" 
                src={APP_MOBILE_IMAGE} 
                alt="Smartphone app Flamengo"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Call to Action details */}
          <div className="order-1 md:order-2 flex flex-col justify-center">
            <h2 className="font-display text-4xl uppercase mb-6 leading-none tracking-tight text-white">
              A Nação em suas mãos
            </h2>
            <p className="font-sans text-base md:text-lg mb-8 text-surface-variant leading-relaxed">
              Baixe o aplicativo oficial do Flamengo para receber alertas em tempo real de gols, notícias exclusivas dos treinos de basquete e futebol, comprar ingressos antes de todo mundo e interagir em transmissões interativas diretamente pelo celular.
            </p>
            <div className="flex flex-wrap gap-4">
              {/* Apple Store Button */}
              <button 
                onClick={() => alert('Download do App Flamengo Oficial para iOS está em desenvolvimento na App Store.')}
                className="bg-white text-on-background px-6 py-3 rounded-lg flex items-center gap-3 hover:bg-surface-variant transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Smartphone className="w-5 h-5 text-primary" />
                <div className="flex flex-col leading-none text-left">
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-secondary">Disponível na</span>
                  <span className="font-sans font-bold text-sm text-on-background mt-0.5">App Store</span>
                </div>
              </button>

              {/* Google Play Button */}
              <button 
                onClick={() => alert('Download do App Flamengo Oficial para Android está em desenvolvimento na Google Play Store.')}
                className="bg-white text-on-background px-6 py-3 rounded-lg flex items-center gap-3 hover:bg-surface-variant transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <Star className="w-5 h-5 text-primary fill-primary" />
                <div className="flex flex-col leading-none text-left">
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-secondary">Disponível no</span>
                  <span className="font-sans font-bold text-sm text-on-background mt-0.5">Google Play</span>
                </div>
              </button>
            </div>
          </div>

        </div>
      </section>

    </motion.div>
  );
}
