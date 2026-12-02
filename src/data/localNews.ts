import type { NewsArticle } from '@/services/newsApi';

export type NewsBodyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface LocalNewsArticle extends NewsArticle {
  body: NewsBodyBlock[];
  companyPath?: string;
}

const takeoverBody: NewsBodyBlock[] = [
  {
    type: 'paragraph',
    text: "On 6 November 2026, Supun Group of Companies took over United Electricals Engineering (Pvt) Ltd, one of Sri Lanka's long-established air conditioning and refrigeration specialists. The takeover joins a trusted name in cooling with a growing business group.",
  },
  {
    type: 'heading',
    level: 2,
    text: 'A Legacy Built Over Decades',
  },
  {
    type: 'paragraph',
    text: 'United Electricals Limited was formed six decades ago. In February 1988, United Electricals Engineering (Pvt) Ltd took over its Air Conditioning and Refrigeration Division. Since then, the company has supplied, installed and maintained domestic air conditioners, central air conditioning systems and commercial refrigeration equipment.',
  },
  {
    type: 'paragraph',
    text: 'Its tagline sums up its approach: "A world of solutions for your cooling needs."',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Vision and Mission',
  },
  {
    type: 'paragraph',
    text: 'Vision: To provide cost-effective and environmentally friendly air conditioning and refrigerating systems.',
  },
  {
    type: 'paragraph',
    text: 'Mission: To give customers innovative, integrated solutions that exceed expectations, with high-quality, customized systems and relevant technology. The company relies on a competent, motivated workforce and strong service and support to excel in supplying and maintaining air conditioning and refrigeration systems.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'What the Company Does',
  },
  {
    type: 'paragraph',
    text: 'United Electricals Engineering has installed a wide range of central air conditioning and refrigeration equipment in government departments, corporations and the private sector:',
  },
  {
    type: 'list',
    items: [
      'Air cooled and water cooled chillers',
      'Air cooled and water cooled packaged units',
      'Self-contained air cooled and precision type air conditioners',
      'Air handling units and fan coil units',
      'Cooling towers (natural draft and forced draft)',
      'Walk-in coolers and walk-in freezers',
      '100% fresh air supply air conditioners',
      'Ceiling suspended air cooled split units',
      'VRF systems',
    ],
  },
  {
    type: 'heading',
    level: 2,
    text: 'Trusted Brands',
  },
  {
    type: 'paragraph',
    text: 'The company represents well-known international brands:',
  },
  {
    type: 'table',
    headers: ['Brand', 'Origin'],
    rows: [
      ['Bumyang', 'South Korea'],
      ['Unilec', 'China'],
      ['Uni-Aire', 'Thailand'],
      ['Frimec', 'Europe'],
      ['Blue Star', 'India'],
      ['Hitachi', 'Japan'],
      ['BSC', 'Singapore'],
    ],
  },
  {
    type: 'heading',
    level: 2,
    text: 'A Proven Track Record Across Sectors',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Hospitals',
  },
  {
    type: 'paragraph',
    text: 'The company has installed central air conditioning in operating theatres, intensive care units and wards that need specialist expertise. It carried out the entire air conditioning and ventilation system of the Golden Key Eye Hospital, Rajagiriya and Nawaloka Hospital, Negombo. Its work also extends to:',
  },
  {
    type: 'list',
    items: [
      'Sri Jayawardenapura Hospital',
      'National Hospital Colombo',
      'Teaching Hospitals at Karapitiya and Peradeniya',
      'Cancer Hospital Maharagama',
      'Military Hospital Narahenpita',
      'General Hospitals at Kandy, Polonnaruwa, Galle and Nuwara Eliya',
      'Base Hospitals at Trincomalee, Balangoda, Kuliyapitiya, Chilaw and Embilipitiya',
      'Several other district and base hospitals',
    ],
  },
  {
    type: 'heading',
    level: 3,
    text: 'Mortuary Coolers',
  },
  {
    type: 'paragraph',
    text: 'The company has installed mortuary coolers at more than 20 hospitals, including General Hospitals at Ragama, Batticaloa, Angoda, Badulla and Polonnaruwa, Lady Ridgeway Hospital, Ashraff Memorial Hospital Kalmunai and the Institute of Legal Medicine & Toxicology, Colombo.',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Banks and Financial Institutions',
  },
  {
    type: 'paragraph',
    text: "Clients include People's Bank branches, DFCC Bank Colombo 02 and several HSBC branches (Wattala, Moratuwa, Lipton Circle, Flower Road and Colombo 01).",
  },
  {
    type: 'heading',
    level: 3,
    text: 'Factories',
  },
  {
    type: 'paragraph',
    text: 'Industrial clients include Duro Pipe Industries, Ceylon Biscuits Ltd, Hayleys ADC Textiles, Polysacks Ltd, Holcim Cement Factory, Ceylon Cold Stores, Kamal Cables, Jafferjee Brothers and Usui Lanka.',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Government Departments and Corporations',
  },
  {
    type: 'paragraph',
    text: "The company has served the Department of Inland Revenue, University of Colombo, Rantambe Power Station, Department of Agriculture (Peradeniya), Ceylon Tourist Board, Sri Lanka Tea Board, the Provincial Council Office Complex in Kurunegala, Airport & Aviation Services (Sri Lanka) Ltd, the Treasury and Public Finance departments, the Department of Postal, the Navy Officers' Mess in Trincomalee and the Buddhist & Pali University.",
  },
  {
    type: 'heading',
    level: 3,
    text: 'Hotels',
  },
  {
    type: 'paragraph',
    text: 'Hotel projects include Colombo Hilton, Hotel Dolphin (Waikkal), Hotel Serendib (Bentota), Le Kandyan Hotel (Kandy), Riverina Hotel (Beruwala), Hotel Nippon (Colombo), Triton Hotel (Ahungalle) and Hermitage Resorts (Galle).',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Showrooms and Office Complexes',
  },
  {
    type: 'paragraph',
    text: 'Clients include Richard Peiris & Company, EAP Edirisinghe, Ratnamahal Jewellers, Singer Sri Lanka outlets (Wattala, Rajagiriya, Negombo and Maharagama), Janashakthi Insurance, Pfizer Ltd, Millennium Information Technologies and Devi Jewellers, among many others.',
  },
  {
    type: 'heading',
    level: 3,
    text: 'Auditoriums',
  },
  {
    type: 'paragraph',
    text: 'Auditorium and public-building installations include the Bar Association, the Medical Faculty at Karapitiya, District Secretariats in Galle, Kaluthara and Colombo, Colombo University, the Tower Hall Theatre Foundation and a police station in Jaffna.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Beyond Sri Lanka: The Maldives',
  },
  {
    type: 'paragraph',
    text: 'The company has also worked overseas. It supplied and installed an air conditioning system in the three-storey dormitory building of Maldives Airport and Aviation. It also installed five cool rooms in the Singapore Airlines in-flight kitchen in Malé, and cold rooms at Adaaran Select Huduranfushi and Adaaran Prestige Vadoo.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'A Landmark Project: Industrial Technology Institute, Colombo 07',
  },
  {
    type: 'paragraph',
    text: "The company's most sophisticated project in Sri Lanka is the air conditioning system for the metrology laboratory at the Industrial Technology Institute (ITI), designed, supplied and installed by the company using Bumyang equipment. It met these demanding design criteria:",
  },
  {
    type: 'list',
    items: [
      'Setting temperature: between 20°C and 23°C',
      'Temperature constancy: ±0.5°C per day',
      'Rise in temperature: ±0.2°C per hour',
      'Relative humidity: 40% to 45%',
      'Air velocity: 0.2 m per second',
      'Room over-pressure: 10 Pa',
      'Sound level: 45 dB(A)',
    ],
  },
  {
    type: 'paragraph',
    text: 'A UNIDO consultant and technical advisor for metrology certified that the system was designed and commissioned to these conditions. In the certificate, he described it as one of the best air conditioning systems designed and installed in Sri Lanka by a local company.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Capability You Can Count On',
  },
  {
    type: 'paragraph',
    text: 'Technical team: The company has engineers, foremen, supervisors and skilled and semi-skilled technicians with 5 to 30 years of experience. In 2007, one of its technicians won the first-ever ASHRAE Technician of the Year Award.',
  },
  {
    type: 'paragraph',
    text: 'Workshop: Skilled technicians overhaul compressors, and air ducts are fabricated at the Peliyagoda workshop.',
  },
  {
    type: 'paragraph',
    text: 'Tools and machinery: Equipment includes lock formers, duct fabricating machines, electric and manual shearing machines, bending machines, welding transformers, oxy-acetylene welding equipment, electrical grinders, cutters and drills.',
  },
  {
    type: 'paragraph',
    text: 'Stores: Spares are stocked at the Peliyagoda stores to support after-sales service.',
  },
  {
    type: 'paragraph',
    text: 'Registrations: Business Reg. No. PV12465 · NCASL Membership No. R-4520 · ICTAD Reg. No. EM-0117',
  },
  {
    type: 'heading',
    level: 2,
    text: 'What the Takeover Means',
  },
  {
    type: 'paragraph',
    text: 'With Supun Group of Companies as the new owner, United Electricals Engineering enters a new chapter. Customers can expect the same experienced technical team, the same trusted brands and the same after-sales support, now with the backing of a larger group.',
  },
  {
    type: 'heading',
    level: 2,
    text: 'Get in Touch',
  },
  {
    type: 'paragraph',
    text: 'United Electricals Engineering (Pvt) Ltd',
  },
  {
    type: 'paragraph',
    text: 'No. 51/29, New Nuge Road, Peliyagoda, Sri Lanka',
  },
  {
    type: 'paragraph',
    text: 'Tel: +94 112 055 026',
  },
  {
    type: 'paragraph',
    text: 'Email: info@supungroup.lk',
  },
];

export const unitedElectricalsTakeover: LocalNewsArticle = {
  id: -1001,
  slug: 'supun-group-takes-over-united-electricals-engineering',
  title: 'Supun Group of Companies Takes Over United Electricals Engineering (Pvt) Ltd',
  summary:
    'On 6 November 2026, Supun Group of Companies took over United Electricals Engineering (Pvt) Ltd, bringing a long-established air conditioning and refrigeration specialist into the Group.',
  content: takeoverBody
    .map((block) => {
      if (block.type === 'list') return block.items.join('\n');
      if (block.type === 'table')
        return [block.headers, ...block.rows].map((row) => row.join(' — ')).join('\n');
      return block.text;
    })
    .join('\n\n'),
  body: takeoverBody,
  category: 'Corporate',
  featuredImage: '/images/news/united-electricals-takeover-2026.webp',
  author: 'Supun Group of Companies',
  publishedDate: '2026-11-06',
  status: 'published',
  companyPath: '/companies/united-electricals-engineering',
};

export const localNewsArticles: LocalNewsArticle[] = [unitedElectricalsTakeover];
export const getLocalNewsBySlug = (slug?: string) =>
  localNewsArticles.find((article) => article.slug === slug);
