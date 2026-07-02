import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Shield, HelpCircle, Star, Calendar, Lock, Flame, Award } from 'lucide-react';
import { 
  BRASILEIRAO_TABLE, 
  LIBERTADORES_GROUP, 
  PLAYOFF_BRACKET, 
  COPA_DO_BRASIL_STATS, 
  TABLES_HERO_BG,
  SQUAD
} from '../data';

export default function TablesView() {
  const [activeTab, setActiveTab] = useState<'brasileirao' | 'libertadores' | 'copadobrasil'>('brasileirao');

  // Get highlighted player images from the squad or data
  const pedro = SQUAD.find(p => p.name === 'Pedro');
  const arrascaeta = SQUAD.find(p => p.name === 'Arrascaeta');
  const rossi = SQUAD.find(p => p.name === 'Rossi');

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="w-full flex flex-col"
    >
      {/* 1. Header Section */}
      <section className="mb-10 pt-4">
        <div className="relative w-full h-[250px] md:h-[350px] overflow-hidden rounded-xl shadow-lg">
          <div 
            className="bg-cover bg-center w-full h-full transform transition-transform duration-700 hover:scale-[1.02]"
            style={{ 
              backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%), url(${TABLES_HERO_BG})` 
            }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
            <span className="bg-primary text-white text-[10px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm w-fit mb-2">
              Temporada 2024
            </span>
            <h1 className="text-white font-display text-3xl md:text-5xl uppercase leading-none">
              Classificações e Resultados
            </h1>
            <p className="text-white/80 font-sans text-sm md:text-base max-w-2xl mt-2">
              Acompanhe o desempenho do Mais Querido em todas as frentes de batalha. Do topo do Brasil à obsessão da glória continental.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Competition Navigation Tabs */}
      <section className="mb-8">
        <div className="flex border-b border-surface-container-highest overflow-x-auto no-scrollbar gap-8">
          <button 
            id="tab-brasileirao"
            onClick={() => setActiveTab('brasileirao')}
            className={`py-4 px-1 whitespace-nowrap font-sans font-bold text-sm uppercase tracking-widest transition-all cursor-pointer border-b-4 ${
              activeTab === 'brasileirao'
                ? 'border-primary text-primary'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            Campeonato Brasileiro
          </button>
          <button 
            id="tab-libertadores"
            onClick={() => setActiveTab('libertadores')}
            className={`py-4 px-1 whitespace-nowrap font-sans font-bold text-sm uppercase tracking-widest transition-all cursor-pointer border-b-4 ${
              activeTab === 'libertadores'
                ? 'border-primary text-primary'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            Libertadores
          </button>
          <button 
            id="tab-copadobrasil"
            onClick={() => setActiveTab('copadobrasil')}
            className={`py-4 px-1 whitespace-nowrap font-sans font-bold text-sm uppercase tracking-widest transition-all cursor-pointer border-b-4 ${
              activeTab === 'copadobrasil'
                ? 'border-primary text-primary'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            Copa do Brasil
          </button>
        </div>
      </section>

      {/* 3. Dynamic Tab Content with AnimatePresence */}
      <section className="min-h-[400px]">
        <AnimatePresence mode="wait">
          
          {/* Tab 1: Brasileirão */}
          {activeTab === 'brasileirao' && (
            <motion.div
              key="brasileirao"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-white border border-surface-container-highest rounded-xl shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-surface-container-highest flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-lg shadow-sm">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl uppercase text-on-background">Série A 2024</h2>
                    <p className="text-secondary text-xs font-sans">Rodada 28 de 38 — Disputa acirrada pelo título nacional</p>
                  </div>
                </div>
                <div>
                  <span className="bg-error text-white text-[10px] font-sans font-bold px-2.5 py-1 rounded uppercase flex items-center gap-1.5 animate-pulse">
                    <span className="w-2 h-2 bg-white rounded-full"></span> Ao Vivo
                  </span>
                </div>
              </div>

              {/* Table Data list */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low text-secondary font-sans font-bold text-xs uppercase tracking-wider">
                      <th className="py-4 px-6 w-16 text-center">Pos</th>
                      <th className="py-4 px-6 min-w-[200px]">Clube</th>
                      <th className="py-4 px-4 text-center">P</th>
                      <th className="py-4 px-4 text-center">J</th>
                      <th className="py-4 px-4 text-center">V</th>
                      <th className="py-4 px-4 text-center">E</th>
                      <th className="py-4 px-4 text-center">D</th>
                      <th className="py-4 px-4 text-center hidden md:table-cell">SG</th>
                      <th className="py-4 px-6 text-center hidden md:table-cell">Últimos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BRASILEIRAO_TABLE.map((row) => (
                      <tr 
                        key={row.position}
                        className={`border-b border-surface-container-low transition-colors ${
                          row.isHighlighted 
                            ? 'bg-primary/5 hover:bg-primary/10 border-l-4 border-l-primary' 
                            : 'hover:bg-surface-container-low/50'
                        }`}
                      >
                        {/* Position */}
                        <td className={`py-4 px-6 text-center font-bold text-sm ${
                          row.isHighlighted ? 'text-primary' : 'text-on-surface'
                        }`}>
                          {row.position}
                        </td>

                        {/* Club */}
                        <td className="py-4 px-6 flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-sans font-bold text-xs ${
                            row.isHighlighted ? 'bg-primary text-white' : 'bg-surface-container-highest text-secondary'
                          }`}>
                            {row.clubShort}
                          </div>
                          <span className={`font-sans text-sm ${row.isHighlighted ? 'font-bold text-primary' : 'text-on-surface'}`}>
                            {row.club}
                          </span>
                        </td>

                        {/* Points, Played, Won, Drawn, Lost */}
                        <td className={`py-4 px-4 text-center font-bold text-sm ${row.isHighlighted ? 'text-primary' : ''}`}>{row.points}</td>
                        <td className="py-4 px-4 text-center text-sm text-secondary">{row.played}</td>
                        <td className="py-4 px-4 text-center text-sm font-semibold">{row.won}</td>
                        <td className="py-4 px-4 text-center text-sm text-secondary">{row.drawn}</td>
                        <td className="py-4 px-4 text-center text-sm text-secondary">{row.lost}</td>

                        {/* Goal Difference */}
                        <td className={`py-4 px-4 text-center text-sm hidden md:table-cell ${row.goalDifference > 0 ? 'text-green-600 font-medium' : 'text-secondary'}`}>
                          {row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}
                        </td>

                        {/* Form Dots */}
                        <td className="py-4 px-6 hidden md:table-cell">
                          <div className="flex justify-center gap-1.5">
                            {row.form.map((f, idx) => (
                              <span 
                                key={idx}
                                className={`w-2 h-2 rounded-full ${
                                  f === 'win' ? 'bg-green-500' : f === 'draw' ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                title={f === 'win' ? 'Vitória' : f === 'draw' ? 'Empate' : 'Derrota'}
                              />
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Qualifiers Zone meanings footer */}
              <div className="p-5 bg-surface-container-low text-xs text-secondary flex flex-wrap gap-x-6 gap-y-2 border-t border-surface-container-highest">
                <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-blue-600 rounded-sm"></span> Libertadores (Fase de Grupos)</div>
                <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-orange-400 rounded-sm"></span> Pré-Libertadores</div>
                <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-green-500 rounded-sm"></span> Copa Sul-Americana</div>
                <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 bg-red-600 rounded-sm"></span> Rebaixamento (Série B)</div>
              </div>
            </motion.div>
          )}

          {/* Tab 2: Libertadores */}
          {activeTab === 'libertadores' && (
            <motion.div
              key="libertadores"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Group Detail */}
              <div className="lg:col-span-7 bg-white border border-surface-container-highest rounded-xl shadow-sm overflow-hidden h-fit">
                <div className="p-6 border-b border-surface-container-highest bg-primary text-white">
                  <h3 className="font-display text-xl uppercase">Grupo E</h3>
                  <p className="text-white/80 font-sans text-xs mt-1">Copa Conmebol Libertadores — Classificação da primeira fase</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low text-secondary font-sans font-bold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="py-4 px-6 w-16 text-center">Pos</th>
                        <th className="py-4 px-6">Equipe</th>
                        <th className="py-4 px-4 text-center">P</th>
                        <th className="py-4 px-4 text-center">J</th>
                        <th className="py-4 px-4 text-center">V</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LIBERTADORES_GROUP.map((row) => (
                        <tr 
                          key={row.position}
                          className={`border-b border-surface-container-low transition-colors ${
                            row.isHighlighted ? 'bg-primary/5 hover:bg-primary/10 border-l-4 border-l-primary' : 'hover:bg-surface-container-low/50'
                          }`}
                        >
                          <td className={`py-4 px-6 text-center font-bold text-sm ${row.isHighlighted ? 'text-primary' : 'text-on-surface'}`}>{row.position}</td>
                          <td className={`py-4 px-6 font-sans text-sm ${row.isHighlighted ? 'font-bold text-primary' : 'text-on-surface'}`}>{row.club}</td>
                          <td className={`py-4 px-4 text-center font-bold text-sm ${row.isHighlighted ? 'text-primary' : 'text-on-surface'}`}>{row.points}</td>
                          <td className="py-4 px-4 text-center text-sm text-secondary">{row.played}</td>
                          <td className="py-4 px-4 text-center text-sm font-semibold text-on-surface">{row.won}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-surface-container-low text-[11px] text-secondary text-center font-sans border-t border-surface-container-highest">
                  Os dois melhores avançam direto para o mata-mata das Oitavas de Final.
                </div>
              </div>

              {/* Playoff Bracket */}
              <div className="lg:col-span-5 bg-white border border-surface-container-highest rounded-xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg uppercase text-on-surface mb-4">Mata-Mata / Fase Final</h3>
                  <div className="space-y-4">
                    {PLAYOFF_BRACKET.map((match, idx) => (
                      <div 
                        key={idx}
                        className={`p-4 rounded-lg border-l-4 flex justify-between items-center ${
                          match.status === 'played'
                            ? 'bg-surface-container-low border-l-green-500'
                            : match.status === 'upcoming'
                            ? 'bg-primary/5 border-l-primary shadow-sm'
                            : 'bg-surface-container-low/50 border-l-secondary opacity-60'
                        }`}
                      >
                        <div>
                          <p className="text-[10px] uppercase text-secondary font-bold font-sans tracking-wide">{match.stage}</p>
                          <p className="font-sans font-bold text-sm text-on-surface mt-0.5">Flamengo vs {match.opponent}</p>
                          {match.score && <p className="text-xs text-secondary/90 mt-1 font-sans">{match.score}</p>}
                        </div>
                        <div>
                          {match.status === 'played' ? (
                            <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded uppercase font-sans">Classificado</span>
                          ) : match.status === 'upcoming' ? (
                            <div className="text-right flex flex-col items-end">
                              <Calendar className="w-3.5 h-3.5 text-primary mb-1" />
                              <span className="text-[10px] text-primary font-bold font-sans uppercase">Próximo Jogo</span>
                            </div>
                          ) : (
                            <Lock className="w-4 h-4 text-secondary/60" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-secondary mt-4 leading-relaxed italic border-t border-surface-container-low pt-4">
                  * A grande decisão da Conmebol Libertadores será realizada em jogo único em estádio neutro.
                </p>
              </div>
            </motion.div>
          )}

          {/* Tab 3: Copa do Brasil */}
          {activeTab === 'copadobrasil' && (
            <motion.div
              key="copadobrasil"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl mx-auto bg-white border border-surface-container-highest rounded-xl shadow-sm overflow-hidden"
            >
              <div className="p-8 text-center bg-gradient-to-br from-primary to-primary-container text-white">
                <h2 className="font-display text-3xl uppercase leading-none text-white">Copa do Brasil 2024</h2>
                <p className="font-sans text-sm text-white/80 mt-1.5 uppercase tracking-widest font-semibold">Rumo ao Pentacampeonato</p>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex flex-col gap-6">
                  
                  {/* Semifinal Panel */}
                  <div className="flex flex-col md:flex-row items-center justify-between p-6 bg-surface-container-low rounded-xl border border-outline-variant gap-6">
                    <div className="text-center flex-1">
                      <div className="w-16 h-16 bg-surface-dim rounded-full mx-auto mb-2 flex items-center justify-center font-display text-xl text-secondary shadow-sm">
                        COR
                      </div>
                      <p className="font-sans font-bold uppercase text-secondary">Corinthians</p>
                    </div>

                    <div className="px-6 text-center">
                      <span className="bg-primary/10 text-primary text-[10px] font-sans font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {COPA_DO_BRASIL_STATS.stage}
                      </span>
                      <div className="text-4xl font-display flex items-center justify-center gap-4 text-on-surface mt-2 mb-1">
                        <span>-</span>
                        <span className="text-primary text-xl font-sans uppercase font-bold">VS</span>
                        <span>-</span>
                      </div>
                      <p className="text-xs text-secondary font-sans">{COPA_DO_BRASIL_STATS.date}</p>
                    </div>

                    <div className="text-center flex-1">
                      <div className="w-16 h-16 bg-primary text-white rounded-full mx-auto mb-2 flex items-center justify-center font-display text-xl shadow-md">
                        FLA
                      </div>
                      <p className="font-sans font-bold uppercase text-primary">Flamengo</p>
                    </div>
                  </div>

                  {/* Copa do Brasil campaign stats bento rows */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-surface-container-low p-4 rounded-lg text-center shadow-sm">
                      <p className="text-xs text-secondary uppercase font-sans font-bold tracking-wider">Jogos Realizados</p>
                      <p className="text-3xl font-display text-on-background mt-1">{COPA_DO_BRASIL_STATS.games}</p>
                    </div>
                    <div className="bg-surface-container-low p-4 rounded-lg text-center shadow-sm">
                      <p className="text-xs text-secondary uppercase font-sans font-bold tracking-wider">Vitórias Rubro-Negras</p>
                      <p className="text-3xl font-display text-primary mt-1">{COPA_DO_BRASIL_STATS.wins}</p>
                    </div>
                    <div className="bg-surface-container-low p-4 rounded-lg text-center shadow-sm">
                      <p className="text-xs text-secondary uppercase font-sans font-bold tracking-wider">Gols Pró (Marcados)</p>
                      <p className="text-3xl font-display text-on-background mt-1">{COPA_DO_BRASIL_STATS.goalsPro}</p>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 4. Player Stats Bento Grid (Destaques da Temporada) */}
      <section className="mt-16">
        <h2 className="font-display text-2xl md:text-3xl uppercase text-on-surface mb-6">
          Destaques da Temporada
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Top Scorer Card: Pedro */}
          <div className="bg-white p-6 rounded-xl border border-surface-container-highest shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <span className="p-2 bg-primary/10 rounded-lg text-primary">
                <Flame className="w-5 h-5 fill-primary" />
              </span>
              <span className="bg-primary text-white font-sans text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-widest">
                ARTILHEIRO
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-sm">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src={pedro?.image} 
                  alt="Pedro"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-display text-xl uppercase text-on-surface">Pedro</p>
                <p className="text-secondary text-sm font-sans mt-0.5">{pedro?.stats?.value || '28 Gols em 2024'}</p>
              </div>
            </div>
          </div>

          {/* Assist Leader Card: Arrascaeta */}
          <div className="bg-white p-6 rounded-xl border border-surface-container-highest shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <span className="p-2 bg-primary/10 rounded-lg text-primary">
                <Award className="w-5 h-5" />
              </span>
              <span className="bg-primary text-white font-sans text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-widest">
                GARÇOM
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-sm">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src={arrascaeta?.image} 
                  alt="De Arrascaeta"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-display text-xl uppercase text-on-surface">De Arrascaeta</p>
                <p className="text-secondary text-sm font-sans mt-0.5">{arrascaeta?.stats?.value || '14 Assistências'}</p>
              </div>
            </div>
          </div>

          {/* Clean Sheets Card: Rossi */}
          <div className="bg-white p-6 rounded-xl border border-surface-container-highest shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <span className="p-2 bg-primary/10 rounded-lg text-primary">
                <Shield className="w-5 h-5 fill-primary/10" />
              </span>
              <span className="bg-primary text-white font-sans text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-widest">
                PAREDÃO
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary shadow-sm">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src={rossi?.image} 
                  alt="Rossi"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-display text-xl uppercase text-on-surface">Rossi</p>
                <p className="text-secondary text-sm font-sans mt-0.5">{rossi?.stats?.value || '18 Clean Sheets'}</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </motion.div>
  );
}
