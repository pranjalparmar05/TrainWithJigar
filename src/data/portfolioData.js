import realImg1 from '../assets/jigar-real-1.jpg';
import realImg2 from '../assets/jigar-real-2.jpg';
import realImg3 from '../assets/jigar-real-3.jpg';
import realImg4 from '../assets/jigar-real-4.jpg';

export const TRAINER_PROFILE = {
  name: 'Jigar',
  handle: '@jigar_fitness_03',
  fullTitle: 'Jigar (Rao Jigar) — Classic Physique Champion & Strength Coach',
  tagline: 'Gujrat Keshari COC Classic Physique 2026 • Mr. Bhavnagar 2025 • Powerlifter & World Record Holder.',
  experienceYears: 8,
  transformationsCount: '400+',
  retentionRate: '98%',
  location: 'Bhavnagar, Gujarat · In-Studio & Online Coaching',
  hours: 'Mon – Sat · 6:00 AM – 9:00 PM',
  email: 'jigarfitness03@gmail.com',
  phone: '+91 98204 55190',
  instagram: 'https://www.instagram.com/jigar_fitness_03/',
  youtube: 'https://www.youtube.com/@jp_Barot_fitness.',
  aboutImage: realImg4,
};

export const HERO_SLIDES = [
  {
    id: 'gujrat-keshari',
    indexLabel: '01',
    tabLabel: 'Gujrat Keshari',
    badge: '🏆 GUJRAT KESHARI COC CLASSIC PHYSIQUE 2026',
    headlineLine1: 'GUJRAT KESHARI',
    headlineHighlight: 'CLASSIC PHYSIQUE',
    year: '2026',
    description:
      'Champion of Champions (COC) Classic Physique 2026. Train directly with Rao Jigar (@jigar_fitness_03) to sculpt symmetry, conditioning, and stage-ready strength.',
    image: realImg1,
    imageAlt: 'Jigar double bicep physique pose — Gujrat Keshari Classic Physique 2026',
    cardTitle: 'Gujrat Keshari 2026',
    cardSub: 'COC Classic Physique Champion',
    cardBadge: '🏆 CHAMPION',
  },
  {
    id: 'mr-bhavnagar',
    indexLabel: '02',
    tabLabel: 'Mr. Bhavnagar',
    badge: '🏆 MR. BHAVNAGAR COC 2025 & GUJRAT CLASSIC GFF 3RD 2026',
    headlineLine1: 'MR. BHAVNAGAR',
    headlineHighlight: 'COC CHAMPION',
    year: '2025',
    description:
      'Backed by podium finishes at Mr. Bhavnagar COC 2025 and Gujarat Classic GFF 2026—structured hypertrophy and fat-loss coaching built for real, lasting results.',
    image: realImg2,
    imageAlt: 'Jigar wide physique pose — Mr. Bhavnagar COC 2025',
    cardTitle: 'Mr. Bhavnagar 2025',
    cardSub: 'Gujarat Classic GFF 3rd • 2026',
    cardBadge: '🥇 TITLE HOLDER',
  },
  {
    id: 'world-record',
    indexLabel: '03',
    tabLabel: 'World Record',
    badge: '🏋️ POWERLIFTER & WORLD RECORD HOLDER',
    headlineLine1: 'POWERLIFTER &',
    headlineHighlight: 'WORLD RECORD',
    year: 'HOLDER',
    description:
      'Combining competitive powerlifting strength with classic physique aesthetics. Science-backed programming, #TrainWithJigar accountability, and zero guesswork.',
    image: realImg3,
    imageAlt: 'Jigar bicep flex pose — Powerlifter & World Record Holder',
    cardTitle: 'World Record Holder',
    cardSub: 'Powerlifting & Physique Coach',
    cardBadge: '🏋️ #TRAINWITHJIGAR',
  },
];

export const TROPHIES = [
  {
    title: 'Gujrat Keshari COC',
    subtitle: 'Classic Physique Champion',
    year: '2026',
  },
  {
    title: 'Mr. Bhavnagar COC',
    subtitle: 'Overall Title Winner',
    year: '2025',
  },
  {
    title: 'Gujarat Classic GFF',
    subtitle: '3rd Place — State Stage',
    year: '2026',
  },
  {
    title: 'World Record Holder',
    subtitle: 'Competitive Powerlifter',
    year: 'PRO',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    id: 'biomechanics',
    title: 'Biomechanics Before Ego',
    description:
      'Every rep is tailored to your joint structure and limb lengths so you build maximum muscle tension without nagging shoulder or lower-back pain.',
  },
  {
    id: 'nutrition',
    title: 'Sustainable Macro Architecture',
    description:
      'No crash diets or banning your favorite Indian meals. We structure protein, carbs, and timing around your workday and social life.',
  },
  {
    id: 'progression',
    title: 'Tracked Progressive Overload',
    description:
      'Every lift, tempo, and recovery metric is logged weekly so you never plateau or guess what weight to put on the bar.',
  },
];

export const CERTIFICATIONS = [
  'Gujrat Keshari COC 2026',
  'Mr. Bhavnagar COC 2025',
  'Gujarat Classic GFF 3rd 2026',
  'Powerlifter & World Record Holder',
];

export const PROGRAMS = [
  {
    id: 'recomp-12',
    category: '1-on-1 Coaching',
    title: '12-Week Body Recomposition',
    description:
      'Flagship transformation protocol designed to strip stubborn body fat while adding dense, visible lean muscle.',
    duration: '12 Weeks',
    frequency: '4–5 Sessions / Wk',
    price: '₹14,999',
    unit: '/ month',
    featured: true,
    features: [
      '4x weekly 1-on-1 coached studio sessions',
      'Custom macro & Indian meal-prep blueprint',
      'Bi-weekly body composition & posing checks',
      'Direct WhatsApp form-check & recovery support',
    ],
  },
  {
    id: 'hypertrophy-online',
    category: 'Online Hybrid',
    title: 'Online Performance Coaching',
    description:
      'Train at your own gym with Jigar in your pocket—complete periodized programming and weekly video form audits.',
    duration: '16 Weeks',
    frequency: '4–6 Days / Wk',
    price: '₹6,499',
    unit: '/ month',
    featured: false,
    features: [
      'Custom training split via coaching app',
      'Weekly video form breakdown',
      'Adaptive calorie & macro adjustments',
      'Weekly 15-min Sunday check-in call',
    ],
  },
  {
    id: 'athletic-prep',
    category: 'Athletic Prep',
    title: 'Classic Physique & Power Prep',
    description:
      'Built for aspiring stage competitors and strength lifters chasing classic symmetry, posing, and barbell PRs.',
    duration: '12 Weeks',
    frequency: '5 Sessions / Wk',
    price: '₹11,999',
    unit: '/ month',
    featured: false,
    features: [
      'Competition posing & stage presentation coaching',
      'Powerlifting peak-week & PR testing protocol',
      'Mobility & injury-resilience warmups',
      'Show-day carb & water peaking guidance',
    ],
  },
  {
    id: 'executive-express',
    category: '1-on-1 Coaching',
    title: 'Executive 45-Min Express',
    description:
      'High-efficiency metabolic strength training engineered for founders and busy professionals on tight schedules.',
    duration: '8 Weeks',
    frequency: '3 Sessions / Wk',
    price: '₹12,499',
    unit: '/ month',
    featured: false,
    features: [
      'Focused 45-minute morning or evening slots',
      'Travel-friendly hotel & dumbbell backups',
      'Stress & sleep-recovery optimization',
      'Restaurant & dining-out macro guide',
    ],
  },
];

export const TRANSFORMATIONS = [
  {
    id: 'arjun',
    client: 'Arjun Mehta',
    program: '12-Week Body Recomposition',
    metric1Val: '-13.5 kg',
    metric1Lbl: 'Fat Lost',
    metric2Val: '+3.8 kg',
    metric2Lbl: 'Lean Muscle',
    quote:
      'Jigar fixed my squat mechanics in week one and built a nutrition plan I could actually follow with family dinners. Down 13.5 kg and stronger than I was in college.',
  },
  {
    id: 'priya',
    client: 'Priya Nair',
    program: 'Online Performance Coaching',
    metric1Val: '+45 kg',
    metric1Lbl: 'Deadlift PR',
    metric2Val: '-9%',
    metric2Lbl: 'Body Fat',
    quote:
      'I used to jump between random YouTube workouts. Having Jigar review my lifts every week gave me structure, confidence in the weight room, and real definition.',
  },
  {
    id: 'rohan',
    client: 'Rohan Deshmukh',
    program: 'Executive 45-Min Express',
    metric1Val: '16 Wks',
    metric1Lbl: 'Consistency',
    metric2Val: '-11 cm',
    metric2Lbl: 'Waistline',
    quote:
      'With 60-hour workweeks I thought getting in shape was impossible. Three focused 45-minute sessions a week with Jigar completely changed my energy and posture.',
  },
];
