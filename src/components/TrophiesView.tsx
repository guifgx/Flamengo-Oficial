import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Crown, Globe, Calendar, Users, Sparkles, Star, ArrowRight, HelpCircle, RefreshCw, CheckCircle2 } from 'lucide-react';

interface TrophyDetail {
  id: string;
  title: string;
  count: number;
  years: string;
  category: 'mundial' | 'continental' | 'nacional' | 'estadual';
  description: string;
  longDescription: string;
  legendaryPlayers: string[];
  keyMoment: string;
  icon: React.ReactNode;
}

const TROPHIES_DATA: TrophyDetail[] = [
  {
    id: 'mundial',
    title: 'Mundial de Clubes / Intercontinental',
    count: 1,
    years: '1981',
    category: 'mundial',
    description: 'O topo do mundo pintado de vermelho e preto em Tóquio.',
    longDescription: 'No dia 13 de dezembro de 1981, o Flamengo encantou o planeta ao vencer o poderoso Liverpool por 3 a 0 no Estádio Nacional de Tóquio. Com uma atuação magistral do camisa 10 Zico, que deu assistência para os gols e participou de todas as jogadas de perigo, o Mengão consagrou-se campeão do mundo.',
    legendaryPlayers: ['Zico', 'Nunes', 'Adílio', 'Júnior', 'Leandro', 'Andrade', 'Raul Plassmann'],
    keyMoment: 'A exibição do primeiro tempo, abrindo 3 a 0 com gols cirúrgicos de Nunes (2) e Adílio antes do intervalo.',
    icon: <Globe className="w-8 h-8 text-yellow-500" />
  },
  {
    id: 'libertadores',
    title: 'Copa Libertadores da América',
    count: 3,
    years: '1981, 2019, 2022',
    category: 'continental',
    description: 'A glória eterna conquistada em três edições lendárias.',
    longDescription: 'O primeiro título veio em 1981 diante do Cobreloa com show de Zico. Em 2019, uma das finais mais dramáticas da história: Gabigol marcou duas vezes aos 44 e 47 minutos do segundo tempo para virar contra o River Plate em Lima. Em 2022, o tri invicto veio sob comando de Dorival Júnior, com Pedro sendo eleito o MVP da competição.',
    legendaryPlayers: ['Zico (1981)', 'Gabigol (2019/2022)', 'Bruno Henrique (2019)', 'De Arrascaeta (2019/2022)', 'Pedro (2022)'],
    keyMoment: 'Os dois gols de Gabigol em menos de três minutos no Estádio Monumental de Lima em 2019.',
    icon: <Trophy className="w-8 h-8 text-yellow-500" />
  },
  {
    id: 'brasileirao',
    title: 'Campeonato Brasileiro',
    count: 8,
    years: '1980, 1982, 1983, 1987, 1992, 2009, 2019, 2020',
    category: 'nacional',
    description: 'Soberania e consistência nacional de norte a sul do país.',
    longDescription: 'O Flamengo é o maior fenômeno do futebol brasileiro, tendo conquistado o Brasileirão em diferentes eras. Do tricampeonato na década de 80 liderado por Zico, passando pelo título da arrancada heróica de Adriano Imperador em 2009, até a campanha avassaladora de 2019 sob o comando do técnico português Jorge Jesus.',
    legendaryPlayers: ['Zico', 'Adriano Imperador', 'Petkovic', 'Gabigol', 'Gerson', 'Éverton Ribeiro'],
    keyMoment: 'A campanha mágica de 2019, batendo recordes históricos de pontos (90), gols e invencibilidade sob Jorge Jesus.',
    icon: <Crown className="w-8 h-8 text-yellow-500" />
  },
  {
    id: 'copadobrasil',
    title: 'Copa do Brasil',
    count: 4,
    years: '1990, 2006, 2013, 2022',
    category: 'nacional',
    description: 'A mística do torneio mais copeiro do país sob a força da Nação.',
    longDescription: 'O torneio de mata-mata mais disputado do Brasil foi conquistado com a força tradicional da torcida no Maracanã. Em 1990, de forma invicta. Em 2006, derrotando o rival Vasco na decisão. Em 2013, guiados pela raça de Hernane Brocador. E em 2022, em uma final épica definida nos pênaltis contra o Corinthians com cobrança final de Rodinei.',
    legendaryPlayers: ['Renato Gaúcho (1990)', 'Obina (2006)', 'Hernane Brocador (2013)', 'Filipe Luís (2022)', 'Rodinei (2022)'],
    keyMoment: 'O Maracanã em êxtase no pênalti decisivo convertido por Rodinei na finalíssima de 2022.',
    icon: <Award className="w-8 h-8 text-yellow-500" />
  },
  {
    id: 'carioca',
    title: 'Campeonato Carioca',
    count: 38,
    years: 'Recordista Absoluto',
    category: 'estadual',
    description: 'Hegemonia absoluta no Rio de Janeiro e o Maracanã como quintal.',
    longDescription: 'O Flamengo estabeleceu uma dinastia no Rio de Janeiro, sendo o maior vencedor da história do torneio estadual. Inúmeros tricampeonatos consecutivos foram conquistados diante de arquibancadas lotadas de vermelho e preto, carimbando o DNA vencedor do clube em sua própria casa.',
    legendaryPlayers: ['Zico', 'Romário', 'Júnior', 'Petkovic', 'Júlio César', 'Gabigol'],
    keyMoment: 'O gol de falta histórico de Petkovic aos 43 minutos do segundo tempo na final de 2001 contra o Vasco.',
    icon: <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
  }
];

const QUIZ_QUESTIONS = [
  {
    question: 'Quem foi o artilheiro do Flamengo na vitória de 3 a 0 sobre o Liverpool no Mundial de 1981?',
    options: ['Zico', 'Nunes', 'Adílio', 'Tita'],
    answer: 'Nunes',
    explanation: 'Nunes marcou dois gols históricos (aos 12 e 41 minutos do primeiro tempo), enquanto Adílio marcou o outro aos 34.'
  },
  {
    question: 'Quantos gols Gabigol marcou na final da Libertadores de 2019 contra o River Plate?',
    options: ['1 gol', '2 gols', '3 gols', 'Nenhum, os gols foram de Bruno Henrique'],
    answer: '2 gols',
    explanation: 'Gabigol marcou os dois gols da virada heróica nos minutos finais do jogo (44\' e 47\' do segundo tempo).'
  },
  {
    question: 'Quem converteu o pênalti decisivo que garantiu o título da Copa do Brasil de 2022?',
    options: ['Arrascaeta', 'Pedro', 'Rodinei', 'David Luiz'],
    answer: 'Rodinei',
    explanation: 'O lateral-direito Rodinei cobrou o último pênalti da disputa alternada contra o Corinthians, sacramentando o tetracampeonato.'
  },
  {
    question: 'Em que ano o Flamengo conquistou o seu primeiro Campeonato Brasileiro?',
    options: ['1980', '1981', '1982', '1987'],
    answer: '1980',
    explanation: 'O primeiro Brasileirão foi conquistado em 1980 após uma final memorável contra o Atlético-MG, vencida por 3 a 2 no Maracanã.'
  }
];

export default function TrophiesView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTrophyDetail, setActiveTrophyDetail] = useState<TrophyDetail | null>(null);

  // Quiz State
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const filteredTrophies = selectedCategory === 'all'
    ? TROPHIES_DATA
    : TROPHIES_DATA.filter(t => t.category === selectedCategory);

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === QUIZ_QUESTIONS[quizIndex].answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-12"
      id="trophies-view-container"
    >
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-surface via-surface-container-low to-primary/10 border border-surface-container-highest p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Galeria da Glória
          </div>
          <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tighter text-on-surface leading-tight">
            Templo de <span className="text-primary font-bold">Troféus</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-secondary leading-relaxed max-w-xl">
            Uma história escrita com sangue, suor, raça e amor. Explore as conquistas mais marcantes que transformaram o Clube de Regatas do Flamengo na maior força e na maior torcida do futebol brasileiro.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="bg-surface-container-low border border-surface-container-highest px-4 py-2 rounded-lg flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-500" />
              <span className="font-mono text-sm font-bold text-on-surface">1 Mundial</span>
            </div>
            <div className="bg-surface-container-low border border-surface-container-highest px-4 py-2 rounded-lg flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-mono text-sm font-bold text-on-surface">3 Libertadores</span>
            </div>
            <div className="bg-surface-container-low border border-surface-container-highest px-4 py-2 rounded-lg flex items-center gap-2">
              <Crown className="w-4 h-4 text-yellow-500" />
              <span className="font-mono text-sm font-bold text-on-surface">8 Brasileiros</span>
            </div>
            <div className="bg-surface-container-low border border-surface-container-highest px-4 py-2 rounded-lg flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-500" />
              <span className="font-mono text-sm font-bold text-on-surface">4 Copas do Brasil</span>
            </div>
          </div>
        </div>

        {/* Decorative Badge */}
        <div className="relative w-44 h-44 flex-shrink-0 bg-primary/5 rounded-full flex items-center justify-center border-2 border-primary/20 animate-pulse">
          <div className="w-36 h-36 bg-gradient-to-br from-primary to-primary-container rounded-full flex flex-col items-center justify-center text-white p-4 text-center shadow-lg">
            <Trophy className="w-12 h-12 text-yellow-300 drop-shadow-md mb-1" />
            <span className="font-display text-2xl font-bold uppercase tracking-tight">54+</span>
            <span className="font-sans text-[9px] uppercase tracking-widest text-white/85">Títulos Principais</span>
          </div>
        </div>
      </div>

      {/* Interactive Gallery Section */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl uppercase tracking-tight text-on-surface">Nossas Conquistas</h2>
            <p className="text-xs text-secondary font-sans">Selecione uma categoria para filtrar a nossa história de ouro.</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Todos os Títulos' },
              { id: 'mundial', label: 'Mundial' },
              { id: 'continental', label: 'Continentais' },
              { id: 'nacional', label: 'Nacionais' },
              { id: 'estadual', label: 'Estaduais' },
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedCategory(filter.id)}
                className={`px-4 py-2 rounded-lg font-sans text-xs uppercase tracking-wider font-semibold transition-all border cursor-pointer ${
                  selectedCategory === filter.id
                    ? 'bg-primary border-primary text-white shadow-sm'
                    : 'bg-surface-container-low border-surface-container-highest text-secondary hover:text-primary hover:border-primary/40'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Trophies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrophies.map((trophy, idx) => (
            <motion.div
              key={trophy.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-surface-container-low rounded-xl border border-surface-container-highest overflow-hidden hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    {trophy.icon}
                  </div>
                  <span className="font-display text-4xl text-primary font-bold bg-primary/5 px-3 py-1 rounded-lg">
                    {trophy.count}x
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg uppercase text-on-surface line-clamp-1">{trophy.title}</h3>
                  <span className="font-mono text-xs text-primary font-bold block mt-1">{trophy.years}</span>
                  <p className="font-sans text-xs text-secondary mt-3 leading-relaxed">
                    {trophy.description}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-surface-container-lowest border-t border-surface-container-highest flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold font-sans tracking-widest text-secondary">{trophy.category}</span>
                <button
                  onClick={() => setActiveTrophyDetail(trophy)}
                  className="font-sans text-xs font-bold text-primary flex items-center gap-1 hover:text-primary-container cursor-pointer focus:outline-none"
                >
                  Ver Detalhes Históricos
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trivia Game Component: "Quiz da Nação" */}
      <div className="bg-surface-container rounded-2xl border border-surface-container-highest overflow-hidden p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-primary/15 rounded-lg text-primary">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-xl uppercase tracking-tight text-on-surface">Quiz da Nação</h2>
            <p className="text-xs text-secondary font-sans">Coloque à prova seu conhecimento sobre a história e glórias do Mengão!</p>
          </div>
        </div>

        {!quizFinished ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-surface-container-highest pb-3">
              <span className="text-xs font-sans text-secondary font-medium">
                Pergunta <strong className="text-on-surface">{quizIndex + 1}</strong> de {QUIZ_QUESTIONS.length}
              </span>
              <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                Acertos: {score}
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-base md:text-lg text-on-surface leading-snug">
                {QUIZ_QUESTIONS[quizIndex].question}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {QUIZ_QUESTIONS[quizIndex].options.map((option) => {
                  let buttonClass = 'bg-surface-container-low border-surface-container-highest hover:bg-surface-container-high text-secondary';
                  
                  if (isAnswered) {
                    if (option === QUIZ_QUESTIONS[quizIndex].answer) {
                      buttonClass = 'bg-green-100 border-green-400 text-green-800 font-semibold';
                    } else if (option === selectedOption) {
                      buttonClass = 'bg-red-100 border-red-400 text-red-800 font-semibold';
                    } else {
                      buttonClass = 'bg-surface-container-low border-surface-container-highest text-secondary/50';
                    }
                  }

                  return (
                    <button
                      key={option}
                      disabled={isAnswered}
                      onClick={() => handleOptionClick(option)}
                      className={`w-full p-4 rounded-xl border text-left font-sans text-sm tracking-wide transition-all ${
                        !isAnswered ? 'cursor-pointer hover:scale-[1.01]' : 'cursor-default'
                      } ${buttonClass}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-surface-container-lowest rounded-xl border border-surface-container-highest space-y-3"
              >
                <div className="flex items-center gap-2">
                  {selectedOption === QUIZ_QUESTIONS[quizIndex].answer ? (
                    <span className="text-green-600 text-xs font-sans font-bold uppercase flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Resposta Correta!
                    </span>
                  ) : (
                    <span className="text-red-600 text-xs font-sans font-bold uppercase flex items-center gap-1 bg-red-50 px-2 py-0.5 rounded">
                      Incorreto!
                    </span>
                  )}
                </div>
                <p className="font-sans text-xs text-secondary leading-relaxed">
                  {QUIZ_QUESTIONS[quizIndex].explanation}
                </p>
                <div className="flex justify-end">
                  <button
                    onClick={handleNextQuestion}
                    className="bg-primary hover:bg-primary-container text-white px-5 py-2 rounded-lg font-sans text-xs uppercase font-bold tracking-wider transition-all cursor-pointer flex items-center gap-1"
                  >
                    {quizIndex + 1 < QUIZ_QUESTIONS.length ? 'Próxima Pergunta' : 'Finalizar Quiz'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 space-y-5">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <Trophy className="w-8 h-8 text-yellow-500" />
            </div>
            <div>
              <h3 className="font-display text-xl uppercase text-on-surface">Quiz Concluído!</h3>
              <p className="font-sans text-sm text-secondary mt-1">
                Você acertou <strong className="text-primary">{score} de {QUIZ_QUESTIONS.length}</strong> perguntas.
              </p>
            </div>

            <div className="max-w-xs mx-auto text-xs font-sans p-3 bg-surface-container-low rounded-lg text-secondary">
              {score === QUIZ_QUESTIONS.length ? (
                <span className="text-green-600 font-bold uppercase block">Membro Oficial do Hall da Fama CRF! ⭐</span>
              ) : score >= 2 ? (
                <span>Muito bom! Você conhece bastante sobre a história gloriosa do Mengão. Rubro-negro de respeito! 💪</span>
              ) : (
                <span>Parece que você precisa estudar um pouco mais a nossa história de glórias. Que tal ler os detalhes históricos acima? 😉</span>
              )}
            </div>

            <button
              onClick={handleRestartQuiz}
              className="bg-primary hover:bg-primary-container text-white px-6 py-2.5 rounded-lg font-sans text-xs uppercase font-bold tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5 shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Jogar Novamente
            </button>
          </div>
        )}
      </div>

      {/* Historical Detail Overlay Modal */}
      {activeTrophyDetail && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-55 overflow-y-auto">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-xl overflow-hidden max-w-2xl w-full shadow-2xl relative"
          >
            {/* Close Button */}
            <button 
              onClick={() => setActiveTrophyDetail(null)}
              className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 transition-all cursor-pointer z-10"
            >
              <RefreshCw className="w-5 h-5 rotate-45" /> {/* Use rotating action/close icon */}
            </button>

            {/* Header Visual */}
            <div className="bg-gradient-to-br from-primary via-primary-container to-secondary p-8 text-white relative overflow-hidden">
              <div className="absolute right-0 bottom-0 text-white/5 font-display text-[150px] leading-none translate-y-12 select-none">
                {activeTrophyDetail.count}x
              </div>
              
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] bg-white text-primary font-sans font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider">
                  Linha Histórica Oficial
                </span>
                <h3 className="font-display text-2xl uppercase leading-none">{activeTrophyDetail.title}</h3>
                <p className="font-mono text-xs text-yellow-300 uppercase tracking-wider font-semibold">
                  Anos: {activeTrophyDetail.years}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <h4 className="font-display text-sm uppercase text-secondary tracking-wider">O Feito Histórico</h4>
                <p className="font-sans text-sm text-secondary leading-relaxed">
                  {activeTrophyDetail.longDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="bg-surface-container-low p-4 rounded-lg">
                  <h4 className="font-display text-xs uppercase text-primary tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    Ícones da Conquista
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTrophyDetail.legendaryPlayers.map(player => (
                      <span key={player} className="bg-white border border-surface-container-highest text-secondary px-2.5 py-1 rounded font-sans text-[11px] font-semibold uppercase">
                        {player}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 rounded-lg">
                  <h4 className="font-display text-xs uppercase text-primary tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    Momento Inesquecível
                  </h4>
                  <p className="font-sans text-[11px] text-secondary leading-relaxed font-medium">
                    {activeTrophyDetail.keyMoment}
                  </p>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => setActiveTrophyDetail(null)}
                  className="bg-on-background hover:bg-primary text-white px-6 py-2.5 rounded-lg font-sans text-xs uppercase font-bold tracking-wider transition-all cursor-pointer inline-block"
                >
                  Fechar Linha do Tempo
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
