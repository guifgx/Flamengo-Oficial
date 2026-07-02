export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'goalkeeper' | 'defender' | 'midfielder' | 'forward';
  image: string;
  country: string;
  stats?: {
    label: string;
    value: string;
  };
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  content: string;
  image: string;
  isFeatured?: boolean;
}

export interface Match {
  id: string;
  competition: string;
  opponent: string;
  opponentLogo: string;
  date: string;
  time: string;
  stadium: string;
  flamengoLogo: string;
}

export interface TableEntry {
  position: number;
  club: string;
  clubShort: string;
  points: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalDifference: number;
  form: ('win' | 'draw' | 'loss')[];
  isHighlighted?: boolean;
  zone?: 'libertadores' | 'pre-libertadores' | 'sul-americana' | 'rebaixamento';
}

export interface PlayoffMatch {
  stage: string;
  opponent: string;
  date: string;
  status: 'upcoming' | 'played' | 'locked';
  score?: string;
}
