import oldTownImg from '../assets/images/old_town_heritage_1787303539002.jpg';
import chilikaImg from '../assets/images/chilika_eco_lagoon_1787303554806.jpg';
import chandakaImg from '../assets/images/chandaka_sanctuary_1787303568390.jpg';

export type TouristPressureLevel = 'Low' | 'Moderate' | 'High';

export type TravelStyle =
  | 'Low tourist crowd'
  | 'Nature & biodiversity'
  | 'Cultural tourism'
  | 'Adventure'
  | 'Community-based tourism'
  | 'Budget-friendly'
  | 'Sustainable destinations';

export interface RecommendationDestination {
  id: string;
  name: string;
  state: string;
  region: string;
  category: 'Wetland' | 'Heritage' | 'Wildlife' | 'Mangrove' | 'Biosphere' | 'Agro-Forestry';
  image: string;
  recommendedBadge: string;
  
  // Tourist Pressure & Footfall
  touristPressureLevel: TouristPressureLevel;
  touristPressureScore: number; // 0-100 (lower is less crowded)
  currentDailyFootfall: number;
  dailyCapacity: number;
  capacityPercentage: number; // % of capacity currently utilized
  isPeakPeriod: boolean;
  peakPeriodName: string;
  currentSeasonStatus: 'Off-Peak' | 'Shoulder Season' | 'Moderate Flow' | 'Peak Flow';

  // Impact Scores (0 - 100)
  environmentalImpactScore: number; // 0-100 (lower pressure / higher eco-health)
  environmentalPressureScore: number; // 0-100 (direct pressure index)
  communityBenefitScore: number; // 0-100 (higher is better)
  conservationScore: number; // 0-100 (higher is better)
  regenerativeRankScore: number; // Overall composite recommendation rank

  // Economic & Environmental Telemetry
  localEconomicBenefitINR: string; // e.g. "₹68.2 Lakhs"
  localRetentionPercent: number; // e.g. 87.8%
  wastePerVisitorKg: number; // e.g. 0.22 kg
  waterPerVisitorL: number; // e.g. 18.4 L
  biodiversityPressureIndex: number; // 1 - 10

  // Explanations
  shortExplanation: string;
  whyVisitNow: string;
  detailedDataExplanation: {
    crowdAnalysis: string;
    communityImpact: string;
    conservationActions: string;
    bestTimeToArrive: string;
    capacityBuffer: string;
  };

  // Filter Categories
  travelStyles: TravelStyle[];
  budgetTier: 'Budget-friendly' | 'Moderate' | 'Premium Eco-Stay';

  // Data Transparency & Oracle
  dataStatus: 'Verified' | 'Live Oracle Sync';
  dataSource: string;
  lastUpdated: string;
  validatorAgency: string;
  auditHash: string;
}

export const recommendationDestinations: RecommendationDestination[] = [
  {
    id: 'chilika-eco-lagoon',
    name: 'Chilika Eco-Lagoon',
    state: 'Odisha',
    region: 'Puri / Khurda / Ganjam',
    category: 'Wetland',
    image: chilikaImg,
    recommendedBadge: 'Top Regenerative Pick',
    
    touristPressureLevel: 'Low',
    touristPressureScore: 42,
    currentDailyFootfall: 680,
    dailyCapacity: 2500,
    capacityPercentage: 27,
    isPeakPeriod: false,
    peakPeriodName: 'Nov – Feb (Migratory Bird Influx)',
    currentSeasonStatus: 'Off-Peak',

    environmentalImpactScore: 86,
    environmentalPressureScore: 35,
    communityBenefitScore: 82,
    conservationScore: 78,
    regenerativeRankScore: 94,

    localEconomicBenefitINR: '₹68.2 Lakhs / mo',
    localRetentionPercent: 87.8,
    wastePerVisitorKg: 0.22,
    waterPerVisitorL: 18.4,
    biodiversityPressureIndex: 2.8,

    shortExplanation: 'Visitor levels are currently below peak period, while local community participation and conservation activities remain strong.',
    whyVisitNow: "Visitor levels are currently 73% below maximum carrying capacity. Low-noise electric catamarans and community-regulated boat cooperatives ensure minimal dolphin disruption while providing direct livelihood income to 34 indigenous fisherfolk hamlets.",
    detailedDataExplanation: {
      crowdAnalysis: 'Operating at 27% carrying capacity (680 daily visitors vs 2,500 safe ecological limit). Satapada & Mangalajodi zones experience calm, unhurried waterways.',
      communityImpact: '87.8% of tourism expenditures flow directly to boatman guilds, local homestays, and self-help dried-fish & handicraft clusters.',
      conservationActions: 'Zero-emission electric boat pilot active; zero single-use plastic enforcement with ₹500 refundable deposit system.',
      bestTimeToArrive: 'Early morning (06:00 AM – 09:30 AM) for tranquil dolphin sightings and gentle weather.',
      capacityBuffer: '1,820 visitor slots available daily without increasing ecological stress.',
    },

    travelStyles: ['Low tourist crowd', 'Nature & biodiversity', 'Community-based tourism', 'Sustainable destinations', 'Budget-friendly'],
    budgetTier: 'Budget-friendly',

    dataStatus: 'Verified',
    dataSource: 'Chilika Development Authority (CDA) & Ecotourism Oracle Feed',
    lastUpdated: '22 Aug 2026',
    validatorAgency: 'Chilika Development Authority (CDA)',
    auditHash: '0x8f2a...c4e9',
  },
  {
    id: 'chandaka-nature-sanctuary',
    name: 'Chandaka Nature Sanctuary',
    state: 'Odisha',
    region: 'Khurda / Cuttack Buffer',
    category: 'Wildlife',
    image: chandakaImg,
    recommendedBadge: 'Highest Conservation Impact',

    touristPressureLevel: 'Low',
    touristPressureScore: 24,
    currentDailyFootfall: 280,
    dailyCapacity: 1200,
    capacityPercentage: 23,
    isPeakPeriod: false,
    peakPeriodName: 'Dec – Jan (Winter Safaris)',
    currentSeasonStatus: 'Off-Peak',

    environmentalImpactScore: 92,
    environmentalPressureScore: 18,
    communityBenefitScore: 88,
    conservationScore: 92,
    regenerativeRankScore: 96,

    localEconomicBenefitINR: '₹19.7 Lakhs / mo',
    localRetentionPercent: 81.8,
    wastePerVisitorKg: 0.28,
    waterPerVisitorL: 21.0,
    biodiversityPressureIndex: 1.9,

    shortExplanation: 'Very low tourist pressure with 100% locally-guided forest treks funding Asian elephant corridor restoration.',
    whyVisitNow: 'Current footfall is at only 23% of sanctuary threshold. Visiting now offers peaceful canopy walks, Deras reservoir sunsets, and direct funding for tribal eco-guides with zero trail congestion.',
    detailedDataExplanation: {
      crowdAnalysis: 'Extremely peaceful footfall of 280 visitors daily across 193 sq km sanctuary area. Wildlife sighting corridors remain undisturbed.',
      communityImpact: 'Local tribal eco-guides from Deras and Godibari receive 100% of guided walk tariffs, supporting 68 indigenous families.',
      conservationActions: 'Forest department wildlife patrols supported by ticket conservation levies; camera trap monitoring active.',
      bestTimeToArrive: 'Dawn (06:30 AM) for bird watching or late afternoon (03:30 PM) for Deras reservoir sunset.',
      capacityBuffer: '920 visitor slots available before reaching alert threshold.',
    },

    travelStyles: ['Low tourist crowd', 'Nature & biodiversity', 'Adventure', 'Community-based tourism', 'Sustainable destinations'],
    budgetTier: 'Budget-friendly',

    dataStatus: 'Verified',
    dataSource: 'Odisha Forest & Wildlife Department E-Pass Audit Registry',
    lastUpdated: '22 Aug 2026',
    validatorAgency: 'Odisha Forest & Wildlife Department',
    auditHash: '0x4d9b...e712',
  },
  {
    id: 'old-town-heritage-zone',
    name: 'Old Town Heritage Zone',
    state: 'Odisha',
    region: 'Bhubaneswar Capital',
    category: 'Heritage',
    image: oldTownImg,
    recommendedBadge: 'Top Cultural Heritage',

    touristPressureLevel: 'Moderate',
    touristPressureScore: 58,
    currentDailyFootfall: 1750,
    dailyCapacity: 4000,
    capacityPercentage: 44,
    isPeakPeriod: false,
    peakPeriodName: 'Maha Shivaratri / Winter Peak',
    currentSeasonStatus: 'Moderate Flow',

    environmentalImpactScore: 74,
    environmentalPressureScore: 42,
    communityBenefitScore: 75,
    conservationScore: 84,
    regenerativeRankScore: 88,

    localEconomicBenefitINR: '₹61.5 Lakhs / mo',
    localRetentionPercent: 72.8,
    wastePerVisitorKg: 0.36,
    waterPerVisitorL: 26.5,
    biodiversityPressureIndex: 3.4,

    shortExplanation: 'Moderate crowd levels with pedestrianized temple heritage walks channeling direct funds to artisan stone carvers.',
    whyVisitNow: 'Bhubaneswar Smart City IoT sensors show steady morning flows with manageable afternoon temple corridors. Heritage walks directly support local brass, stone, and sweet cooperatives.',
    detailedDataExplanation: {
      crowdAnalysis: 'Steady 44% capacity. Footfall is distributed efficiently via designated heritage walking loops around Bindu Sagar and Lingaraj.',
      communityImpact: '72.8% of tourist spending stays with local priest guilds, traditional potters, and hereditary stone artisans.',
      conservationActions: 'Bindu Sagar sacred tank rejuvenation project funded by municipal eco-tax; electric shuttle zone active.',
      bestTimeToArrive: 'Early morning (06:00 AM – 08:30 AM) or evening aarti (05:30 PM – 07:30 PM).',
      capacityBuffer: '2,250 visitor capacity available across 32 heritage monuments.',
    },

    travelStyles: ['Cultural tourism', 'Community-based tourism', 'Budget-friendly', 'Sustainable destinations'],
    budgetTier: 'Budget-friendly',

    dataStatus: 'Verified',
    dataSource: 'Bhubaneswar Smart City IoT & Municipal Corporation (BMC) Feed',
    lastUpdated: '22 Aug 2026',
    validatorAgency: 'Bhubaneswar Municipal Corporation (BMC)',
    auditHash: '0x1c83...92a1',
  },
];
