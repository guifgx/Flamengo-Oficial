import { Player, NewsArticle, Match, TableEntry, PlayoffMatch } from './types';

export const FLAMENGO_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMMm2HtDEBwQzOFQtkVN01kLoX2JX8JMlG9aAOWhtcDTHyTsyDUtUjZZ6uZe7PuEZlOCVZu-GTuRdT_UAvQKwkoS8jcUqiDvPsYbaTgjRFecE8AjGmAzBnkjKt8bV0vwY3DdGhd9Dqh8q4vN7HOcG_xPvcrcd_64LDSkSbfLT2VYSz-FZMW_rbS-pFnMoOKA8FMJvEmt8psIXio28hUYXL_llA8qcBQ7tOiJt75NV1yWXMdgkNaY-9bQ';
export const PALMEIRAS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuApsIyNQ-iHsg-Z-MnIzHfsC3Mxo0vFf7OhkAR-1vwyuX8IqZQsu83HauAF3yQJNTRH4tcnSWMeVfVjouHDjnwNbkxcwP7ikfT1jmUikXKN6N6olxmQ00nNCp52o09cPstzSShSOTd-dKmgD4E_D0yqGdGohf2alN0o8p8tBjuUKpMQNHXw7beMOh94vHgFq4Wl-Wm5FV_D-toecRQ8NjMvULrzzCGcxogIQiEYycjxjddjxkzu8VA0oA';

export const HERO_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjZvZhTfoHTwSKK96EUwzYqLBj6HITDSOOQdVBtqJ3q7YgcsMpnqKApH5ZLLStYxbSufA4HdfTCGBpRgfh_RZ_EgSJsYxqP4WMgAQQGQ4fMfN5vqY2zW03841MAFe-fFfd0QFhqImNBB0DIfOOXBsSx1v5QyNc9XNSjDKuzOMh4o_mzJ181q6nVOzfrtaLVFQqpG1ZlKAkqNrb1eSGwbreuSwb5e6CAJGvXmlTkkqJLPljsgdAntx0BA';
export const TABLES_HERO_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNXXmANQr0NmLLxqj17oUwIkc-Or97G7lNwDQGuuSPy2qUk-54FFFvlvuuxPk5xlfAmevdsfXeh9ZTeCTKEjmgM-xOUwZh8-KEP3bz0Pj07eA5GHNDmslVyrFL33c6kx4BeX2MHexs43DFtoIXNRBa8AI5D2kuGOWcPPNLYFD4xmH0KbwXdQT3nV1ANvtPvfrtu1L7swV_ssLjaU8zkmzX5OTH6kxL9mKt9P31R0Root_QJwr3olD_zA';
export const APP_MOBILE_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWjzeh9Ze49V93XwzBukYw7582GxzauyPZC6F0Aa9dP_M6KZ3nD_ao8WOfrruvZDIv8uLq-DR3wgVirEhrYPlFv7W1y7zA5cDw9pHRfmN5SQl_hbvNaZMqs7V7U2Ie4rui7JAFi1mrttO3oVSdfpgBoayBKDiyhVci3z3tVTpSe3CVb7TWqFSb7kpKhpvoz6FKoO0e17PAtcIWFrtovgMhEqdntW9-u0oUF7KD8-HW3hu_H6IhftC9ag';

export const NEXT_MATCH: Match = {
  id: 'm1',
  competition: 'Brasileirão 2024',
  opponent: 'Palmeiras',
  opponentLogo: PALMEIRAS_LOGO,
  date: 'Dom, 11 Ago',
  time: '16:00',
  stadium: 'Maracanã, RJ',
  flamengoLogo: FLAMENGO_LOGO,
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'n1',
    title: 'Flamengo vence clássico e assume a liderança isolada do Brasileirão',
    category: 'Futebol Profissional',
    date: '08 Ago 2024',
    content: 'Com gols de Pedro e Arrascaeta, o Rubro-Negro dominou a partida do início ao fim e fez a festa da torcida no Maracanã lotado em uma exibição de gala técnica.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-hdWZFdqbBhWOUooWWzDf67WHSV1q4M52l3EAs0lqLs2PYe9DKaNp4Y3I_aDqZGcrBuiO4528BDd2vg9viGsmi8MB_YyA--HX7wUweH0rYZmsKTT1Ae1Wnn3pTXNOBd3jZbJdzm_hGcgX0P31Y9xPBkJNGPXLgXGwfuo4MnM-xz9z_hixy9BgNuMz96apo6_YP9ZE3F8y32vHYFn4tL2LeUaG9r6qx1pnG7MUsgUsYDC99lCMY1o39Q',
    isFeatured: true,
  },
  {
    id: 'n2',
    title: 'Elenco se reapresenta no Ninho do Urubu visando a Libertadores',
    category: 'Treino',
    date: '07 Ago 2024',
    content: 'Tite comanda atividade tática e foca na recuperação física dos atletas após a sequência desgastante de jogos decisivos, planejando os próximos embates.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB1GYGBS3cLX2Ey100RxQg7Gho_r-_PAsORRhcakpX737eKaFnE581zZx6ljPN_q0wQFmpF8N7kn_2kPbxHd2pAagRxWwtzu_E3NMN10qNmVVS7jWuFsP_lx7B6flFicm7bCw0UzCzIGn8fr9EvNlQA-01i4QyAIMPQKx_5remLxNSFNR3Iu4HbqOThNyA_sd_K0_IkEmAieFC8lbSuKDNE0hmdlCIx6uZYNgZ9DQgfAk1KlkGvcRytQ',
  },
  {
    id: 'n3',
    title: 'Novo terceiro uniforme é lançado e bate recorde de vendas',
    category: 'Loja Oficial',
    date: '06 Ago 2024',
    content: 'Inspirado na história do remo, o novo manto negro com detalhes prateados conquistou o coração dos torcedores em poucas horas nas lojas físicas e virtuais.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv4J9ybKNbqmGqpRWIHtXt3s50h5RdurBGIvYI38mkpU8c0OLS7eyLSiWJUbTsFNIGKZNSjD6fWrWzoSoFRt9ujOEF9TouQ1bOmx0a6z7d_K9eumBAGJnhyv0f8KiJDvJcODw-ErQdHhbJC3xlUgA7ounHdlU4DagiqmkIjouqzRkzhOEPSz804qc4zSeV29VAJm4eKDDxR_lwUGzIRY6sp8SYXtppUmAIh13jChGCKSHW1JjhgMx4Sg',
  },
  {
    id: 'n4',
    title: 'FlaBasquete anuncia reforço de peso para a próxima temporada do NBB',
    category: 'Esportes Olímpicos',
    date: '05 Ago 2024',
    content: 'O armador americano chega ao clube com a missão de buscar o título nacional e manter a hegemonia rubro-negra nas quadras de basquete sul-americanas.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAByIKAaZxr8ecwQ2_GBiFvLWDWHzjANUJJiqVluXPu2mCXed83uoA5_xfP_nnKiVQWtWWKBrNU2OFaAihZY5DiFXFMJPK14YoQeDUFb47q95lHczIFr_uB20qOD6PE8a4cJzjIJwNL5rsxuLXxwbRFW6AUAjaDuLQe3ThP6nv8zHPfgBhX49E9zbslZmVgVXkCfUlSQ6tqZodiRL_g912BrRj6d4EhkpTX4Nu8gF8nBMy0BhEVR7iG4A',
  },
  {
    id: 'n5',
    title: 'Flamengo expande projeto social para comunidades no Rio de Janeiro',
    category: 'Clube',
    date: '04 Ago 2024',
    content: 'Iniciativa busca levar esporte e educação para milhares de jovens, reforçando o papel social e transformador da maior instituição do país.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJySgf9THxjGXV6fkZ4sItLky2lzB9igr-nAcOJy48nLu9kysnwBUS5xQ41IEmKaQUofBl1nWadyi5yjF0MCj0zdZJdoIkax8LJpb755B-_HRwI9JbuFyDbz6s7-TLNXUfF9PQWCNDcIRVZa5tBT_rCN4KhubqBBmUTWAIZWSUaU3LKPeqJz7sWrPL68uikxlWEKXl5q7cVpVJaBrgK_K8CNTdqH2WfkDSw1qJ7vClfLKxzOb4jGNJXg',
  },
];

export const SQUAD: Player[] = [
  // Goleiros
  {
    id: 'p1',
    name: 'Rossi',
    number: 1,
    position: 'goalkeeper',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuoM8e28kV-KledTOyM1GeQ7uvSwd93P1BKpn_QDgwwWMuJJuFugQukNY7-_9X5iX6x9mVGRkVGFBbuukzxpZxjLWSlRSJM1Hw-RTGVKSAYrCOavOZHRcOhra_pvznefWI9Rcgr8UneraNKnPTxXvGm14alZPZDnBJqzSq5CGSj_5_l-MQpNPeAt62U2HjHL3LP9nrajEojHsql4Hrrkacf-6ShjLwMvpisbhL40tDH_LSH43lOtHXcw',
    country: 'Argentina',
    stats: { label: 'PAREDÃO', value: '18 Clean Sheets' }
  },
  {
    id: 'p2',
    name: 'M. Cunha',
    number: 25,
    position: 'goalkeeper',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOG0FGhSDqt63ZnhqomrPD185G2RJ5R-eSAkDMuI3iBdcmbwPh29H_8nYvuyGiWPdwIWtUUxT0Q-MIS1Or5oAk4TqEVqtg_XeZopDB95fNfgvawsFEntHLvqKuiZWxQ5lw0BbeD5-QJb4Xc_UsOP1y6ZuQbTnhhWFhSe2RdYZdaSwzyoqV4wTRiGvzuQgUayZwO_IQ1NOBcw0BfbqofBcX2dn1zITY4VdZF-yEDXoHiKfm7N4zLpHhVA',
    country: 'Brasil',
  },
  // Zagueiros
  {
    id: 'p3',
    name: 'Léo Pereira',
    number: 4,
    position: 'defender',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR45H6X49tObCV-HlkyVAkSXYrleIiVxrPPgM2mfYOyw2OiP-sCVVuTFDzuuXFoVspYZ68LPzqkIcmNWx022TZCAkN0YDore_-VLomY0MAcP3IiWrvYxilIAwhFOMT7u27htgpynlMzTPw4sqyESGqMQvoJOxr0jQXeLDg7E-WI5UeOTZ8ICJmyqeYNJWvqIkdRGGqCPxlKm8fzyuKt0atiQQXVsxR3f85FVCv9ZiXLnpur2W3xrchOg',
    country: 'Brasil',
  },
  {
    id: 'p4',
    name: 'F. Bruno',
    number: 15,
    position: 'defender',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrh2l2Vnz_9q8XUE2dtHyIfQ86nas8Nq9C1rCJP9cN-eF9HM-C6SINmU-qZ8OdNO4rLqnjixKqqdlmvG_DiaGgPwlnqeogA8RJKinjwfVtaPXkW2LZbqmJ9xkKOc1GuOR1IoID3Kwg9gPY-Hs3p6VRXw6DS4nWfd94EAqxiNcBvOTRfPaSmJxIp6uTuTAYc5ZzWFy9iHbJYYXVMRfs8CN77YXUOnffBpnxcNndTnKT61Ft8VaJFsJ7vw',
    country: 'Brasil',
  },
  {
    id: 'p5',
    name: 'David Luiz',
    number: 23,
    position: 'defender',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOovV6ZW10E8LlgHNFxZZxG71-3wOVpDeM0v-eXbjRNnMfJoQnksKOArBgRF9pMUZMcyZn8o7iSRMHnAbW4pHXmiE5fwuQwSh1jM0D0kIcJpImGJLvTr08xltpeegCtiSpp-8c4jxGDZ66qd84_u4mHOe0zvTeiqVzh5_nQ9g5L0t08oiba_mwK_SYA75JNmicic4wF6DQ8tzY0Wb_AthW6z_FaV4SGFS9psjbNFcpCjq3voqONEokXA',
    country: 'Brasil',
  },
  // Meias
  {
    id: 'p6',
    name: 'Gerson',
    number: 8,
    position: 'midfielder',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzOQ6E7aCXb60kPsWhwKWUZut8Faa6SPUObAzOS-u_SVxIRKA8z9yk-OTwTWdukIjWD6IDC4Jh0wv17u06kchNaDFWJsGHbMG_uvvgeX2TyUQG3DLOFy0PM-XwhqKnEst8DO3YzSvoD6JIeX_8wS4V8qIrPmNoAafnsjYNFFfEkLHeidmP7UKKIX81QAZ3RC1hM_Coji6tNyL8puvatVddxQtBsWLriGONybuU09qt-5x92T-GPhh4nw',
    country: 'Brasil',
  },
  {
    id: 'p7',
    name: 'Arrascaeta',
    number: 14,
    position: 'midfielder',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVvvEB46mWckSt3iZWMtOAsBz48IFXpJwPAZNs6zhvf3ti8hfmbUavbNC45xXmJDLZFviyGNQHTz9JnGums9LBEwsNBoUqsbU5RQW6P_f83xZ3qy00c_X8XGsfMl2ZW1mDxs8tqi7x21EU4hUf1UIDx8jmvbgoS62m1lePSjEi2-gjBuN2m4lEc-gg3QknOvb0vMNV4i-LvvXAtVpilbTJXLJFIhZGJ1k2eHDNCcL0zmzeS3Myjgrh0w',
    country: 'Uruguai',
    stats: { label: 'GARÇOM', value: '14 Assistências' }
  },
  {
    id: 'p8',
    name: 'De La Cruz',
    number: 18,
    position: 'midfielder',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi-Pdo243bsSLJAFxLDwO5l0fWlxiQ32uGyCFU-YrwFyJvWucZJ506ketpSQdgVDQyKRwY0tH1Njf9D2rC9TuowhvL35P56T7UvL9ev6kSZYzuiXupUE6YBALaoabhg2J1-WKh2tnaT0TA-ZKU7H-wiTV3PzKoXXCPZkjdkerLcqGOD8ZwGo7Q4Pu-gOuVfcjQ1HZRlaYkLd9rbRR-bBwuvNCOyUH9nx1CRJgx8bBBgRymobX-ZrhByA',
    country: 'Uruguai',
  },
  // Atacantes
  {
    id: 'p9',
    name: 'Pedro',
    number: 9,
    position: 'forward',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFI13tWYS9BGAqL8atyPan_SKPlATJWFeBJ55OhLJ9RzuEqyXg9lJcvNL6UAAzXUc-fWJkTr50rbk8voa3nUVZ6GmcxBp7kJ8TAPLnrLVK01R1vn-P5TMqv1enHw8627Pzqo1zRn3df12UcTGejgBjUEvmypUJk5umc7dzVikz32b4G-Uv5JxrARRKXWNS1hOsjaIBegpY3Y-0bs-NXirWxya5f4sVrRrdYoVjrf95AZ-EoiIzA88QJQ',
    country: 'Brasil',
    stats: { label: 'ARTILHEIRO', value: '28 Gols em 2024' }
  },
  {
    id: 'p10',
    name: 'Bruno Henrique',
    number: 27,
    position: 'forward',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCutj9p2_TZNJAFo8g1_RQgBoENzM9z1SnBRMVvDP7SWf9Pt2-FG5U0N9fnODgF0l3Eu-4vWuwW7PCW2kDV7CHwO-Nc69dvRC4vJNWnX-DrItAReX6DDV6o-l1gZGMolJZVECyMpzS-r7pvPAmRBWcxABpLiSmwP0Jdj-jmMPGBqgx23debeaZ4TJpvKocVGcxiUypuLQ3NyJRYhqMBGnx-rHOVbyBdeaEL02hYpNIElvpcSt5FBbCDpg',
    country: 'Brasil',
  },
  {
    id: 'p11',
    name: 'Luiz Araújo',
    number: 7,
    position: 'forward',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACnRw0f9-2EaKKaExn8h1mKpp12LdRMaHuX5USTSlnT4QJVQd_HN3XUukKuvrcBA4EEpZZsmkFNKzCtRYXrPQk_ZyFX7ZRcrEalS1uwyPGGdYF9COY_gbY8CxCKsa8nh_F727u_WR3Y7kwmM8saZfGiIU5k08Wdqh5AYp9LnC0nLQJSOU2LKU-QKoywMMMGOWT39XVWhojyeRBDwpqP_BbszJ4OP-0rigI4rjifgcR1_-ReYIcnk0V1w',
    country: 'Brasil',
  }
];

export const BRASILEIRAO_TABLE: TableEntry[] = [
  { position: 1, club: 'Botafogo', clubShort: 'BT', points: 57, played: 27, won: 17, drawn: 6, lost: 4, goalDifference: 22, form: ['win', 'win', 'draw', 'win', 'loss'], zone: 'libertadores' },
  { position: 2, club: 'FLAMENGO', clubShort: 'FLA', points: 54, played: 27, won: 16, drawn: 6, lost: 5, goalDifference: 18, form: ['win', 'win', 'win', 'loss', 'win'], isHighlighted: true, zone: 'libertadores' },
  { position: 3, club: 'Palmeiras', clubShort: 'PM', points: 53, played: 27, won: 16, drawn: 5, lost: 6, goalDifference: 15, form: ['win', 'win', 'draw', 'win', 'win'], zone: 'libertadores' },
  { position: 4, club: 'Fortaleza', clubShort: 'FO', points: 52, played: 27, won: 15, drawn: 7, lost: 5, goalDifference: 12, form: ['loss', 'loss', 'win', 'win', 'loss'], zone: 'libertadores' },
  { position: 5, club: 'São Paulo', clubShort: 'SP', points: 47, played: 27, won: 14, drawn: 5, lost: 8, goalDifference: 9, form: ['win', 'loss', 'win', 'loss', 'draw'], zone: 'pre-libertadores' },
  { position: 6, club: 'Bahia', clubShort: 'BA', points: 46, played: 27, won: 13, drawn: 7, lost: 7, goalDifference: 8, form: ['loss', 'win', 'loss', 'win', 'draw'], zone: 'pre-libertadores' },
  { position: 7, club: 'Cruzeiro', clubShort: 'CR', points: 43, played: 27, won: 12, drawn: 7, lost: 8, goalDifference: 5, form: ['draw', 'loss', 'win', 'loss', 'draw'], zone: 'sul-americana' },
  { position: 8, club: 'Internacional', clubShort: 'IN', points: 41, played: 25, won: 11, drawn: 8, lost: 6, goalDifference: 7, form: ['win', 'win', 'win', 'draw', 'win'], zone: 'sul-americana' },
];

export const LIBERTADORES_GROUP: TableEntry[] = [
  { position: 1, club: 'FLAMENGO', clubShort: 'FLA', points: 13, played: 6, won: 4, drawn: 1, lost: 1, goalDifference: 9, form: ['win', 'win', 'draw', 'win', 'loss'], isHighlighted: true },
  { position: 2, club: 'Palestino', clubShort: 'PAL', points: 10, played: 6, won: 3, drawn: 1, lost: 2, goalDifference: 2, form: ['win', 'loss', 'win', 'draw', 'win'] },
  { position: 3, club: 'Bolívar', clubShort: 'BOL', points: 9, played: 6, won: 3, drawn: 0, lost: 3, goalDifference: -1, form: ['loss', 'win', 'loss', 'loss', 'win'] },
  { position: 4, club: 'Millonarios', clubShort: 'MIL', points: 3, played: 6, won: 0, drawn: 3, lost: 3, goalDifference: -10, form: ['loss', 'draw', 'loss', 'draw', 'loss'] },
];

export const PLAYOFF_BRACKET: PlayoffMatch[] = [
  { stage: 'Oitavas de Final', opponent: 'Bolívar', date: 'Agosto 2024', status: 'played', score: 'Ida: 2-0 | Volta: 0-1 (Agregado: 2-1)' },
  { stage: 'Quartas de Final', opponent: 'Peñarol', date: '26/09/2024', status: 'upcoming', score: 'Ida: 0-1 | Volta a disputar' },
  { stage: 'Semifinal', opponent: 'A Definir', date: 'Outubro 2024', status: 'locked' },
  { stage: 'Final', opponent: 'A Definir', date: '30/11/2024', status: 'locked' },
];

export const COPA_DO_BRASIL_STATS = {
  games: 6,
  wins: 5,
  goalsPro: 12,
  nextOpponent: 'Corinthians',
  stage: 'Semifinal',
  date: 'Data a definir',
};
