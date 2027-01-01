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
    title: '12-Week Recomp',
    description: 'Strip stubborn fat while building dense, stage-ready muscle.',
    duration: '12 Wks',
    frequency: '4–5x / Wk',
    price: '₹14,999',
    unit: '/ month',
    featured: true,
    features: [
      '1-on-1 studio coaching sessions',
      'Custom Indian macro meal plan',
      'Direct WhatsApp form & check-ins',
    ],
  },
  {
    id: 'hypertrophy-online',
    category: 'Online Hybrid',
    title: 'Online Coaching',
    description: 'Train anywhere with periodized splits and weekly form audits.',
    duration: '16 Wks',
    frequency: '4–6x / Wk',
    price: '₹6,499',
    unit: '/ month',
    featured: false,
    features: [
      'Custom split via coaching app',
      'Weekly video form breakdown',
      'Adaptive macros & Sunday calls',
    ],
  },
  {
    id: 'athletic-prep',
    category: 'Athletic Prep',
    title: 'Physique & Power',
    description: 'For competitors and lifters chasing symmetry and barbell PRs.',
    duration: '12 Wks',
    frequency: '5x / Wk',
    price: '₹11,999',
    unit: '/ month',
    featured: false,
    features: [
      'Stage posing & presentation',
      'Powerlifting peak & PR protocol',
      'Show-day carb & water peaking',
    ],
  },
  {
    id: 'executive-express',
    category: '1-on-1 Coaching',
    title: 'Executive 45-Min',
    description: 'High-efficiency strength training built for busy schedules.',
    duration: '8 Wks',
    frequency: '3x / Wk',
    price: '₹12,499',
    unit: '/ month',
    featured: false,
    features: [
      'Focused 45-min studio slots',
      'Travel & hotel workout backups',
      'Dining-out macro guide',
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
  {
    id: 'kunal',
    client: 'Kunal Gohil',
    program: 'Physique & Power',
    metric1Val: '+35 kg',
    metric1Lbl: 'Bench Press PR',
    metric2Val: '8%',
    metric2Lbl: 'Stage Body Fat',
    quote:
      'Training with a Gujrat Keshari champion hits different. Jigar dialed in my peak week, posing transitions, and strength numbers for my very first Classic Physique show.',
  },
  {
    id: 'sneha',
    client: 'Sneha Patel',
    program: '12-Week Recomp',
    metric1Val: '-10.2 kg',
    metric1Lbl: 'Fat Lost',
    metric2Val: '+18 kg',
    metric2Lbl: 'Squat Gain',
    quote:
      'No extreme cardio or starving. Jigar taught me how to track macros with home-cooked Gujarati food and lift with proper form without knee pain.',
  },
  {
    id: 'devansh',
    client: 'Devansh Jadeja',
    program: 'Online Coaching',
    metric1Val: '+5.1 kg',
    metric1Lbl: 'Lean Mass',
    metric2Val: '20 Wks',
    metric2Lbl: 'Transformation',
    quote:
      'Every Sunday check-in kept me locked in. Jigar adjusted my volume and calories right before plateaus hit—best investment I have made in my health.',
  },
];
