export interface AkunMLBB {
  id: string;
  rank: string;
  skinCount: number;
  heroCount: number;
  winrate: string;
  harga: number;
  status: 'Ready' | 'Terjual';
  skinHighlight: string;
  image: string;
}

export const DATA_AKUN: AkunMLBB[] = [
  {
    id: 'CP-001',
    rank: 'Mythical Immortal B100',
    skinCount: 420,
    heroCount: 124,
    winrate: '71.2%',
    harga: 2850000,
    status: 'Ready',
    skinHighlight: 'Legend Granger',
    image: 'https://th.bing.com/th/id/OIP.2a6XjcGWR4aPXsTJqThzJwHaDt?w=302&h=174&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    id: 'CP-002',
    rank: 'Mythical Glory B78',
    skinCount: 310,
    heroCount: 120,
    winrate: '66.8%',
    harga: 1650000,
    status: 'Ready',
    skinHighlight: 'Collector Angela',
    image: 'https://th.bing.com/th/id/OIP.6OgFdSSywq_6CJSNO0IeYgHaEK?w=305&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    id: 'CP-003',
    rank: 'Mythic Honor B32',
    skinCount: 195,
    heroCount: 110,
    winrate: '62.4%',
    harga: 950000,
    status: 'Ready',
    skinHighlight: 'Aspirants Layla',
    image: 'https://th.bing.com/th/id/OIP.C9KoT2AsQBdgSAZxUZGsMgHaEK?w=280&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    id: 'CP-004',
    rank: 'Legend 1',
    skinCount: 145,
    heroCount: 98,
    winrate: '58.9%',
    harga: 550000,
    status: 'Ready',
    skinHighlight: 'Lucky Box Lancelot',
    image: 'https://th.bing.com/th/id/OIP.oYCJg7apt87e6cp62FUsKQHaEL?w=285&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    id: 'CP-005',
    rank: 'Mythic Grading',
    skinCount: 160,
    heroCount: 104,
    winrate: '60.1%',
    harga: 250000,
    status: 'Terjual',
    skinHighlight: 'Dragon Tamer Lengkap',
    image: 'https://th.bing.com/th/id/OIP.wQmvWjLyjIUKxx8zobt5ewHaEK?w=300&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
  },
  {
    id: 'CP-006',
    rank: 'Legend 3',
    skinCount: 92,
    heroCount: 86,
    winrate: '55.5%',
    harga: 320000,
    status: 'Ready',
    skinHighlight: 'Chou epic',
    image: 'https://th.bing.com/th/id/OIP.yGLfWVKPcuLtH2o2d149ZwHaEK?w=327&h=187&c=7&r=0&o=7&pid=1.7&rm=3',
  },
];
