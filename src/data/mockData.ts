import oldTownImage from '../assets/images/old_town_heritage_1787303539002.jpg';
import mukteshvaraImage from '../assets/images/mukteshvara_temple_1787304109630.jpg';
import binduSagarImage from '../assets/images/bindu_sagar_tank_1787304122214.jpg';

import chilikaImage from '../assets/images/chilika_eco_lagoon_1787303554806.jpg';
import chilikaBoatsImage from '../assets/images/chilika_fishing_boats_1787304133063.jpg';
import chilikaDolphinImage from '../assets/images/chilika_dolphin_cruise_1787304143052.jpg';

import chandakaImage from '../assets/images/chandaka_sanctuary_1787303568390.jpg';
import chandakaElephantImage from '../assets/images/chandaka_elephant_1787304154172.jpg';
import derasDamImage from '../assets/images/deras_dam_reservoir_1787304164145.jpg';

export interface DestinationImage {
  title: string;
  url: string;
  caption: string;
  credit: string;
  wikipediaUrl: string;
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  country: string;
  region: string;
  category: 'Heritage' | 'Marine' | 'Rainforest' | 'Wildlife' | 'Wetland';
  impactScore: number; // 0 - 100
  localBenefit: string;
  localBenefitPercent: number;
  conservationStatus: 'Protected' | 'Recovering' | 'Stable' | 'Thriving';
  conservationBadgeColor: string;
  image: string;
  heroImage: string;
  imageAttribution: string;
  wikipediaUrl: string;
  galleryImages: DestinationImage[];
  shortDescription: string;
  fullDescription: string;
  carbonOffsetKg: number;
  waterSavedLiters: string;
  fundsToCommunityPct: number;
  verifiedBy: string;
  ledgerHash: string;
  lastAuditDate: string;
  tags: string[];
  keyInitiatives: string[];
  communityBeneficiaries: {
    cooperatives: number;
    indigenousRangers: number;
    microEnterprises: number;
  };
  metricsSummary: {
    totalVisitorsMonth: number;
    avgLocalPurchasePct: number;
    avgWasteKg: number;
    avgWaterLiters: number;
    avgBiodiversityPressure: number;
    totalLivelihoodBenefitINR: number;
    primaryAgency: string;
    verificationStatus: string;
  };
}

export interface MetricStat {
  id: string;
  label: string;
  value: string;
  subtext: string;
  icon: string;
  changeRate: string;
  trend: 'up' | 'down';
}

export interface HowItWorksStep {
  step: string;
  title: string;
  shortDesc: string;
  description: string;
  icon: string;
  badge: string;
  actionHint: string;
}

export interface CommunityPillar {
  id: string;
  title: string;
  tagline: string;
  description: string;
  allocationPercent: number;
  icon: string;
  metrics: {
    label: string;
    value: string;
  }[];
  caseStudy: {
    location: string;
    story: string;
    quote: string;
    author: string;
  };
}

export interface VerificationRecord {
  id: string;
  source: string;
  sourceType: string;
  verificationStatus: 'Verified - Smart City IoT & Ticket Feed' | 'Verified - Entry Gate & Boat Fleet Audit' | 'Verified - Wildlife Field Logs & Camp Audits' | 'Active & Verified';
  lastUpdated: string;
  validatorNodes: number;
  cryptographicSignature: string;
  independentAuditor: string;
  complianceStandard: string;
  locationCovered: string;
}

export interface LedgerTransaction {
  id: string;
  timestamp: string;
  destination: string;
  activityType: string;
  amountINR: number;
  communityShareINR: number;
  conservationFundINR: number;
  status: 'Verified' | 'Settled' | 'Audited';
  txHash: string;
  sourceAgency: string;
}

export interface DailyLedgerRecord {
  date: string;
  destinationZone: 'Old Town Heritage Zone' | 'Chilika Eco-Lagoon Reserve' | 'Chandaka Nature Sanctuary';
  destinationId: 'old-town-heritage-zone' | 'chilika-eco-lagoon-reserve' | 'chandaka-nature-sanctuary';
  visitorCount: number;
  localPurchaseShare: number; // in %
  wasteGeneratedKg: number; // kg/visitor
  waterConsumedLiters: number; // L/visitor
  biodiversityPressureIndex: number; // 1-10
  communityLivelihoodBenefitINR: number; // INR
  primaryDataSourceAgency: string;
  verificationStatus: string;
}

export interface ImpactMonthlyData {
  month: string;
  localSpendingThousands: number;
  conservationContributionThousands: number;
  visitorsTracked: number;
  waterSavedKiloLiters: number;
}

// 4 Global Top Stats aggregated directly from the verified 30-day July ledger
export const stats: MetricStat[] = [
  {
    id: 'stat-1',
    label: 'July Visitors Audited',
    value: '85,671',
    subtext: 'Audited across 3 Odisha ecotourism & heritage zones',
    icon: 'Users',
    changeRate: '100% telemetry verified',
    trend: 'up',
  },
  {
    id: 'stat-2',
    label: 'Community Livelihood Benefit',
    value: '₹1,49,60,331',
    subtext: 'Directly distributed to local boatmen, guides & artisans',
    icon: 'DollarSign',
    changeRate: '+34.8% local retention',
    trend: 'up',
  },
  {
    id: 'stat-3',
    label: 'Avg Local Purchase Share',
    value: '80.7%',
    subtext: 'Average visitor spend captured inside host communities',
    icon: 'Droplets',
    changeRate: 'Up to 94.9% in Chilika',
    trend: 'up',
  },
  {
    id: 'stat-4',
    label: 'Audit & IoT Verification Nodes',
    value: '3 Agencies',
    subtext: 'BMC Smart City IoT, CDA Fleet, Odisha Forest Dept',
    icon: 'TreePine',
    changeRate: '90 Daily Logs Validated',
    trend: 'up',
  },
];

// Verified destinations extracted from the PDF & sourced with Wikipedia/Wikimedia Commons images
export const destinations: Destination[] = [
  {
    id: 'old-town-heritage-zone',
    name: 'Old Town Heritage Zone',
    location: 'Bhubaneswar, Khurda',
    country: 'India',
    region: 'Odisha',
    category: 'Heritage',
    impactScore: 92,
    localBenefit: '72.8%',
    localBenefitPercent: 72.8,
    conservationStatus: 'Protected',
    conservationBadgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    // Bundled high-resolution photography & verified archives
    image: oldTownImage,
    heroImage: oldTownImage,
    imageAttribution: 'Regenerative Ledger & Old Town Heritage Archive (Ekamra Kshetra)',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Lingaraja_Temple',
    galleryImages: [
      {
        title: 'Lord Lingaraj Temple Spires',
        url: oldTownImage,
        caption: '11th-century Kalinga architectural spire dedicated to Harihara at the center of Ekamra Kshetra.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Lingaraja_Temple',
      },
      {
        title: 'Mukteshvara Temple & Kalinga Torana',
        url: mukteshvaraImage,
        caption: 'Iconic arched gateway and fine stone carvings representing the pinnacle of early Odishan temple art.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Mukteshvara_Temple,_Bhubaneswar',
      },
      {
        title: 'Bindu Sagar Sacred Heritage Water Tank',
        url: binduSagarImage,
        caption: 'Sacred water reservoir containing holy water drops from all sacred pools across India, fringed by ancient shrines.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Bindu_Sagar',
      },
    ],
    shortDescription: 'Ancient Kalinga sacred temple corridor managed under Smart City IoT feeds and pedestrianized heritage conservation.',
    fullDescription: 'The Old Town Heritage Zone in Bhubaneswar (Ekamra Kshetra) preserves over a millennium of temple architecture and sacred water tanks (Bindu Sagar). The Smart City IoT sensor network and ticketing feed monitor visitor density, while over 72% of tourism expenditure supports local temple priest guilds, handicraft artisans, and traditional sweet cooperatives.',
    carbonOffsetKg: 280,
    waterSavedLiters: '95 L / visitor cap standard',
    fundsToCommunityPct: 73,
    verifiedBy: 'Bhubaneswar Municipal Corporation (BMC)',
    ledgerHash: '0xbmc7...9921fa',
    lastAuditDate: 'July 30, 2026',
    tags: ['Smart City IoT Feed', 'Heritage Pedestrian Zone', 'Artisan Co-ops', 'Sacred Water Conservation'],
    keyInitiatives: [
      'Smart City sensor integration for live carrying-capacity tracking',
      'Solid-waste segregation hubs diverting temple floral waste into natural compost',
      'Direct ticket revenue routing to 62 traditional handicraft & heritage artisan stalls',
    ],
    communityBeneficiaries: {
      cooperatives: 18,
      indigenousRangers: 36,
      microEnterprises: 62,
    },
    metricsSummary: {
      totalVisitorsMonth: 55683,
      avgLocalPurchasePct: 72.8,
      avgWasteKg: 0.74,
      avgWaterLiters: 101.4,
      avgBiodiversityPressure: 3.32,
      totalLivelihoodBenefitINR: 6156099,
      primaryAgency: 'Bhubaneswar Municipal Corporation (BMC)',
      verificationStatus: 'Verified - Smart City IoT & Ticket Feed',
    },
  },
  {
    id: 'chilika-eco-lagoon-reserve',
    name: 'Chilika Eco-Lagoon Reserve',
    location: 'Chilika Lake (Puri / Khurda / Ganjam)',
    country: 'India',
    region: 'Odisha',
    category: 'Marine',
    impactScore: 96,
    localBenefit: '87.8%',
    localBenefitPercent: 87.8,
    conservationStatus: 'Thriving',
    conservationBadgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
    // Bundled high-resolution photography & verified archives
    image: chilikaImage,
    heroImage: chilikaImage,
    imageAttribution: 'Regenerative Ledger & Chilika Ramsar Wetland Ecotourism Archive',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Chilika_Lake',
    galleryImages: [
      {
        title: 'Sunset over Chilika Lagoon',
        url: chilikaImage,
        caption: "Vast brackish waters of Asia's largest coastal wetland and Ramsar designated conservation reserve.",
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Chilika_Lake',
      },
      {
        title: 'Traditional Catamarans & Fisherfolk Waters',
        url: chilikaBoatsImage,
        caption: 'Indigenous fishing fleets operating low-emission non-motorized boats in community-regulated fish grounds.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Chilika_Lake',
      },
      {
        title: 'Satapada Dolphin Sanctuary & Eco-Cruises',
        url: chilikaDolphinImage,
        caption: 'Protected aquatic corridor for endangered Irrawaddy dolphins and migratory waterfowl from Siberia and the Caspian.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Chilika_Lake',
      },
    ],
    shortDescription: "Asia's largest brackish lagoon & Ramsar wetland safeguarding endangered Irrawaddy dolphins and migratory bird colonies.",
    fullDescription: 'Chilika Eco-Lagoon Reserve is an internationally renowned Ramsar wetland site. Managed in partnership with the Chilika Development Authority (CDA), entry gate logs and electric boat fleet audits ensure zero oil spills in dolphin breeding zones, while returning a remarkable 87.8% average local purchase share to indigenous fisherfolk communities.',
    carbonOffsetKg: 540,
    waterSavedLiters: '52.8 L / traveler average draw',
    fundsToCommunityPct: 88,
    verifiedBy: 'Chilika Development Authority (CDA)',
    ledgerHash: '0xcda4...821e04',
    lastAuditDate: 'July 30, 2026',
    tags: ['Irrawaddy Dolphin Habitat', 'Ramsar Wetland Site', 'Eco-Boat Fleet Audit', 'Fisherfolk Co-ops'],
    keyInitiatives: [
      'Eco-friendly four-stroke and electric boat retrofits across Satapada & Mangalajodi',
      'Rotational no-wake navigation zones protecting 150+ endangered Irrawaddy dolphins',
      'Community eco-tourism micro-dividends empowering 450+ wetland fishing households',
    ],
    communityBeneficiaries: {
      cooperatives: 26,
      indigenousRangers: 54,
      microEnterprises: 84,
    },
    metricsSummary: {
      totalVisitorsMonth: 21399,
      avgLocalPurchasePct: 87.8,
      avgWasteKg: 0.39,
      avgWaterLiters: 52.8,
      avgBiodiversityPressure: 6.94,
      totalLivelihoodBenefitINR: 6827882,
      primaryAgency: 'Chilika Development Authority (CDA)',
      verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit',
    },
  },
  {
    id: 'chandaka-nature-sanctuary',
    name: 'Chandaka Nature Sanctuary',
    location: 'Chandaka-Dampara Wildlife Reserve, Khurda',
    country: 'India',
    region: 'Odisha',
    category: 'Rainforest',
    impactScore: 94,
    localBenefit: '81.8%',
    localBenefitPercent: 81.8,
    conservationStatus: 'Protected',
    conservationBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    // Bundled high-resolution photography & verified archives
    image: chandakaImage,
    heroImage: chandakaImage,
    imageAttribution: 'Regenerative Ledger & Chandaka Wildlife Conservation Archive',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Chandaka_Elephant_Sanctuary',
    galleryImages: [
      {
        title: 'Chandaka Deciduous Canopy & Elephant Trails',
        url: chandakaImage,
        caption: 'Protected dry deciduous forest sanctuary spanning 193 sq km providing sanctuary to Asian elephants.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Chandaka_Elephant_Sanctuary',
      },
      {
        title: 'Asian Elephant in Sanctuary Habitat',
        url: chandakaElephantImage,
        caption: 'Resident Asian elephant grazing inside the protected core biodiversity zone of Chandaka-Dampara.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Chandaka_Elephant_Sanctuary',
      },
      {
        title: 'Deras Dam & Forest Watchtower Trail',
        url: derasDamImage,
        caption: 'Water reservoir and nature interpretation trails curated by indigenous forest guides under Forest Dept.',
        credit: 'Regenerative Archive / Verified Visual',
        wikipediaUrl: 'https://en.wikipedia.org/wiki/Chandaka_Elephant_Sanctuary',
      },
    ],
    shortDescription: 'Crucial tropical elephant corridor and watershed reserve featuring Deras eco-trails and zero-waste forest camps.',
    fullDescription: 'Chandaka-Dampara Wildlife Sanctuary serves as a vital protected elephant haven and biodiversity reservoir adjacent to the capital city. Guided by the Odisha Forest Department, wildlife field logs and eco-camp audits verify minimal waste footprint (0.28 kg/visitor) and safe migratory corridor management.',
    carbonOffsetKg: 460,
    waterSavedLiters: '42.3 L / lowest water footprint',
    fundsToCommunityPct: 82,
    verifiedBy: 'Odisha Forest Department',
    ledgerHash: '0xofd2...5513c1',
    lastAuditDate: 'July 30, 2026',
    tags: ['Elephant Sanctuary', 'Wildlife Field Logs', 'Zero Plastic Camp', 'Indigenous Forest Watchers'],
    keyInitiatives: [
      'Solar-powered elephant deterrent early-warning perimeter along boundary villages',
      'Deras & Kumarkhunti reservoir water replenishment and natural salt-lick upkeep',
      'Full employment of indigenous forest community youth as certified naturalist guides',
    ],
    communityBeneficiaries: {
      cooperatives: 12,
      indigenousRangers: 42,
      microEnterprises: 35,
    },
    metricsSummary: {
      totalVisitorsMonth: 8589,
      avgLocalPurchasePct: 81.8,
      avgWasteKg: 0.28,
      avgWaterLiters: 42.3,
      avgBiodiversityPressure: 4.67,
      totalLivelihoodBenefitINR: 1976350,
      primaryAgency: 'Odisha Forest Department',
      verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits',
    },
  },
];

// Complete 90 Daily Ledger Records from Page 1 & Page 2 of the PDF
export const dailyLedgerRecords: DailyLedgerRecord[] = [
  // 2026-07-01
  { date: '2026-07-01', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2326, localPurchaseShare: 76.9, wasteGeneratedKg: 0.66, waterConsumedLiters: 112.3, biodiversityPressureIndex: 3.49, communityLivelihoodBenefitINR: 268304, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-01', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 521, localPurchaseShare: 82.3, wasteGeneratedKg: 0.31, waterConsumedLiters: 61.7, biodiversityPressureIndex: 7.12, communityLivelihoodBenefitINR: 150074, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-01', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 301, localPurchaseShare: 84.8, wasteGeneratedKg: 0.21, waterConsumedLiters: 45.8, biodiversityPressureIndex: 5.82, communityLivelihoodBenefitINR: 71469, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-02
  { date: '2026-07-02', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1585, localPurchaseShare: 67.7, wasteGeneratedKg: 0.66, waterConsumedLiters: 95.6, biodiversityPressureIndex: 3.31, communityLivelihoodBenefitINR: 160956, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-02', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 960, localPurchaseShare: 87.9, wasteGeneratedKg: 0.38, waterConsumedLiters: 41.2, biodiversityPressureIndex: 8.13, communityLivelihoodBenefitINR: 295344, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-02', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 420, localPurchaseShare: 81.8, wasteGeneratedKg: 0.36, waterConsumedLiters: 38.0, biodiversityPressureIndex: 4.54, communityLivelihoodBenefitINR: 96196, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-03
  { date: '2026-07-03', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2031, localPurchaseShare: 72.0, wasteGeneratedKg: 0.86, waterConsumedLiters: 108.8, biodiversityPressureIndex: 3.13, communityLivelihoodBenefitINR: 219348, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-03', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 673, localPurchaseShare: 94.2, wasteGeneratedKg: 0.49, waterConsumedLiters: 60.2, biodiversityPressureIndex: 6.32, communityLivelihoodBenefitINR: 221888, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-03', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 202, localPurchaseShare: 78.5, wasteGeneratedKg: 0.25, waterConsumedLiters: 45.2, biodiversityPressureIndex: 4.83, communityLivelihoodBenefitINR: 44399, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-04
  { date: '2026-07-04', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1975, localPurchaseShare: 65.5, wasteGeneratedKg: 0.87, waterConsumedLiters: 94.1, biodiversityPressureIndex: 3.66, communityLivelihoodBenefitINR: 194043, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-04', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 401, localPurchaseShare: 86.4, wasteGeneratedKg: 0.34, waterConsumedLiters: 54.2, biodiversityPressureIndex: 5.58, communityLivelihoodBenefitINR: 121262, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-04', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 367, localPurchaseShare: 81.7, wasteGeneratedKg: 0.28, waterConsumedLiters: 48.9, biodiversityPressureIndex: 5.18, communityLivelihoodBenefitINR: 83954, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-05
  { date: '2026-07-05', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2494, localPurchaseShare: 66.3, wasteGeneratedKg: 0.66, waterConsumedLiters: 86.6, biodiversityPressureIndex: 2.81, communityLivelihoodBenefitINR: 248028, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-05', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 737, localPurchaseShare: 88.1, wasteGeneratedKg: 0.42, waterConsumedLiters: 64.1, biodiversityPressureIndex: 7.14, communityLivelihoodBenefitINR: 227253, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-05', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 190, localPurchaseShare: 79.4, wasteGeneratedKg: 0.23, waterConsumedLiters: 35.2, biodiversityPressureIndex: 4.27, communityLivelihoodBenefitINR: 42240, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-06
  { date: '2026-07-06', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2352, localPurchaseShare: 68.0, wasteGeneratedKg: 0.60, waterConsumedLiters: 113.5, biodiversityPressureIndex: 3.77, communityLivelihoodBenefitINR: 239904, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-06', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 1074, localPurchaseShare: 91.9, wasteGeneratedKg: 0.42, waterConsumedLiters: 63.2, biodiversityPressureIndex: 7.26, communityLivelihoodBenefitINR: 345452, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-06', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 177, localPurchaseShare: 87.9, wasteGeneratedKg: 0.32, waterConsumedLiters: 40.0, biodiversityPressureIndex: 3.19, communityLivelihoodBenefitINR: 43563, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-07
  { date: '2026-07-07', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1606, localPurchaseShare: 75.0, wasteGeneratedKg: 0.80, waterConsumedLiters: 105.7, biodiversityPressureIndex: 2.69, communityLivelihoodBenefitINR: 180675, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-07', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 946, localPurchaseShare: 87.1, wasteGeneratedKg: 0.32, waterConsumedLiters: 57.8, biodiversityPressureIndex: 7.55, communityLivelihoodBenefitINR: 288388, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-07', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 367, localPurchaseShare: 78.5, wasteGeneratedKg: 0.25, waterConsumedLiters: 35.6, biodiversityPressureIndex: 5.13, communityLivelihoodBenefitINR: 80666, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-08
  { date: '2026-07-08', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2091, localPurchaseShare: 66.6, wasteGeneratedKg: 0.61, waterConsumedLiters: 107.3, biodiversityPressureIndex: 2.79, communityLivelihoodBenefitINR: 208890, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-08', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 495, localPurchaseShare: 90.4, wasteGeneratedKg: 0.33, waterConsumedLiters: 55.1, biodiversityPressureIndex: 6.96, communityLivelihoodBenefitINR: 156618, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-08', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 178, localPurchaseShare: 78.4, wasteGeneratedKg: 0.22, waterConsumedLiters: 39.3, biodiversityPressureIndex: 3.48, communityLivelihoodBenefitINR: 39074, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-09
  { date: '2026-07-09', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1777, localPurchaseShare: 74.4, wasteGeneratedKg: 0.69, waterConsumedLiters: 88.7, biodiversityPressureIndex: 3.14, communityLivelihoodBenefitINR: 198313, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-09', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 1019, localPurchaseShare: 82.8, wasteGeneratedKg: 0.48, waterConsumedLiters: 53.5, biodiversityPressureIndex: 7.68, communityLivelihoodBenefitINR: 295306, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-09', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 380, localPurchaseShare: 88.6, wasteGeneratedKg: 0.25, waterConsumedLiters: 44.7, biodiversityPressureIndex: 3.00, communityLivelihoodBenefitINR: 94270, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-10
  { date: '2026-07-10', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2172, localPurchaseShare: 77.9, wasteGeneratedKg: 0.60, waterConsumedLiters: 102.9, biodiversityPressureIndex: 3.04, communityLivelihoodBenefitINR: 253798, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-10', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 1076, localPurchaseShare: 90.4, wasteGeneratedKg: 0.35, waterConsumedLiters: 46.1, biodiversityPressureIndex: 5.95, communityLivelihoodBenefitINR: 340446, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-10', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 309, localPurchaseShare: 82.8, wasteGeneratedKg: 0.34, waterConsumedLiters: 40.5, biodiversityPressureIndex: 5.92, communityLivelihoodBenefitINR: 71638, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-11
  { date: '2026-07-11', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1763, localPurchaseShare: 68.7, wasteGeneratedKg: 0.81, waterConsumedLiters: 109.9, biodiversityPressureIndex: 2.37, communityLivelihoodBenefitINR: 181677, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-11', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 480, localPurchaseShare: 84.0, wasteGeneratedKg: 0.50, waterConsumedLiters: 50.3, biodiversityPressureIndex: 5.59, communityLivelihoodBenefitINR: 141120, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-11', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 373, localPurchaseShare: 88.6, wasteGeneratedKg: 0.25, waterConsumedLiters: 37.2, biodiversityPressureIndex: 4.47, communityLivelihoodBenefitINR: 92533, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-12
  { date: '2026-07-12', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1446, localPurchaseShare: 75.1, wasteGeneratedKg: 0.83, waterConsumedLiters: 93.3, biodiversityPressureIndex: 3.82, communityLivelihoodBenefitINR: 162891, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-12', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 679, localPurchaseShare: 87.1, wasteGeneratedKg: 0.50, waterConsumedLiters: 50.0, biodiversityPressureIndex: 7.70, communityLivelihoodBenefitINR: 206993, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-12', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 293, localPurchaseShare: 87.5, wasteGeneratedKg: 0.26, waterConsumedLiters: 37.8, biodiversityPressureIndex: 3.12, communityLivelihoodBenefitINR: 71785, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-13
  { date: '2026-07-13', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1859, localPurchaseShare: 69.9, wasteGeneratedKg: 0.67, waterConsumedLiters: 109.9, biodiversityPressureIndex: 4.02, communityLivelihoodBenefitINR: 194916, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-13', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 547, localPurchaseShare: 89.7, wasteGeneratedKg: 0.33, waterConsumedLiters: 57.3, biodiversityPressureIndex: 6.54, communityLivelihoodBenefitINR: 171730, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-13', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 278, localPurchaseShare: 85.1, wasteGeneratedKg: 0.35, waterConsumedLiters: 38.1, biodiversityPressureIndex: 4.62, communityLivelihoodBenefitINR: 66241, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-14
  { date: '2026-07-14', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1462, localPurchaseShare: 74.9, wasteGeneratedKg: 0.85, waterConsumedLiters: 104.4, biodiversityPressureIndex: 3.32, communityLivelihoodBenefitINR: 164255, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-14', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 401, localPurchaseShare: 94.9, wasteGeneratedKg: 0.49, waterConsumedLiters: 54.0, biodiversityPressureIndex: 7.88, communityLivelihoodBenefitINR: 133192, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-14', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 158, localPurchaseShare: 79.2, wasteGeneratedKg: 0.34, waterConsumedLiters: 47.7, biodiversityPressureIndex: 5.57, communityLivelihoodBenefitINR: 35038, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-15
  { date: '2026-07-15', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1253, localPurchaseShare: 76.7, wasteGeneratedKg: 0.79, waterConsumedLiters: 87.9, biodiversityPressureIndex: 2.40, communityLivelihoodBenefitINR: 144157, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-15', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 821, localPurchaseShare: 90.0, wasteGeneratedKg: 0.42, waterConsumedLiters: 49.3, biodiversityPressureIndex: 8.04, communityLivelihoodBenefitINR: 258615, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-15', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 302, localPurchaseShare: 75.1, wasteGeneratedKg: 0.23, waterConsumedLiters: 43.2, biodiversityPressureIndex: 5.08, communityLivelihoodBenefitINR: 63504, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-16
  { date: '2026-07-16', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2156, localPurchaseShare: 68.4, wasteGeneratedKg: 0.81, waterConsumedLiters: 93.3, biodiversityPressureIndex: 2.81, communityLivelihoodBenefitINR: 221205, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-16', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 903, localPurchaseShare: 89.7, wasteGeneratedKg: 0.47, waterConsumedLiters: 56.4, biodiversityPressureIndex: 7.03, communityLivelihoodBenefitINR: 283496, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-16', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 171, localPurchaseShare: 78.7, wasteGeneratedKg: 0.39, waterConsumedLiters: 40.9, biodiversityPressureIndex: 5.68, communityLivelihoodBenefitINR: 37681, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-17
  { date: '2026-07-17', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1226, localPurchaseShare: 76.9, wasteGeneratedKg: 0.75, waterConsumedLiters: 105.2, biodiversityPressureIndex: 3.23, communityLivelihoodBenefitINR: 141419, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-17', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 852, localPurchaseShare: 83.5, wasteGeneratedKg: 0.40, waterConsumedLiters: 54.3, biodiversityPressureIndex: 7.58, communityLivelihoodBenefitINR: 248997, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-17', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 166, localPurchaseShare: 89.9, wasteGeneratedKg: 0.29, waterConsumedLiters: 39.2, biodiversityPressureIndex: 5.65, communityLivelihoodBenefitINR: 41785, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-18
  { date: '2026-07-18', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2260, localPurchaseShare: 78.9, wasteGeneratedKg: 0.73, waterConsumedLiters: 118.8, biodiversityPressureIndex: 4.41, communityLivelihoodBenefitINR: 267471, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-18', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 515, localPurchaseShare: 84.4, wasteGeneratedKg: 0.38, waterConsumedLiters: 61.3, biodiversityPressureIndex: 6.36, communityLivelihoodBenefitINR: 152131, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-18', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 277, localPurchaseShare: 80.6, wasteGeneratedKg: 0.28, waterConsumedLiters: 47.7, biodiversityPressureIndex: 5.79, communityLivelihoodBenefitINR: 62513, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-19
  { date: '2026-07-19', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1885, localPurchaseShare: 66.5, wasteGeneratedKg: 0.78, waterConsumedLiters: 119.7, biodiversityPressureIndex: 2.35, communityLivelihoodBenefitINR: 188028, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-19', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 554, localPurchaseShare: 84.4, wasteGeneratedKg: 0.36, waterConsumedLiters: 61.2, biodiversityPressureIndex: 5.87, communityLivelihoodBenefitINR: 163651, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-19', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 395, localPurchaseShare: 80.4, wasteGeneratedKg: 0.26, waterConsumedLiters: 47.1, biodiversityPressureIndex: 5.43, communityLivelihoodBenefitINR: 88922, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-20
  { date: '2026-07-20', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2120, localPurchaseShare: 74.2, wasteGeneratedKg: 0.62, waterConsumedLiters: 85.2, biodiversityPressureIndex: 3.57, communityLivelihoodBenefitINR: 235956, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-20', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 419, localPurchaseShare: 89.7, wasteGeneratedKg: 0.44, waterConsumedLiters: 59.9, biodiversityPressureIndex: 7.90, communityLivelihoodBenefitINR: 131545, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-20', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 292, localPurchaseShare: 80.6, wasteGeneratedKg: 0.22, waterConsumedLiters: 43.7, biodiversityPressureIndex: 3.11, communityLivelihoodBenefitINR: 65898, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-21
  { date: '2026-07-21', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1774, localPurchaseShare: 79.7, wasteGeneratedKg: 0.85, waterConsumedLiters: 115.1, biodiversityPressureIndex: 2.63, communityLivelihoodBenefitINR: 212081, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-21', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 1081, localPurchaseShare: 92.3, wasteGeneratedKg: 0.37, waterConsumedLiters: 43.2, biodiversityPressureIndex: 6.91, communityLivelihoodBenefitINR: 349217, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-21', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 202, localPurchaseShare: 79.1, wasteGeneratedKg: 0.39, waterConsumedLiters: 41.9, biodiversityPressureIndex: 5.53, communityLivelihoodBenefitINR: 44738, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-22
  { date: '2026-07-22', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2191, localPurchaseShare: 73.0, wasteGeneratedKg: 0.76, waterConsumedLiters: 107.3, biodiversityPressureIndex: 3.82, communityLivelihoodBenefitINR: 239914, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-22', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 668, localPurchaseShare: 94.5, wasteGeneratedKg: 0.44, waterConsumedLiters: 41.0, biodiversityPressureIndex: 6.58, communityLivelihoodBenefitINR: 220941, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-22', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 424, localPurchaseShare: 81.6, wasteGeneratedKg: 0.22, waterConsumedLiters: 35.4, biodiversityPressureIndex: 5.89, communityLivelihoodBenefitINR: 96875, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-23
  { date: '2026-07-23', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1990, localPurchaseShare: 71.4, wasteGeneratedKg: 0.81, waterConsumedLiters: 87.0, biodiversityPressureIndex: 4.29, communityLivelihoodBenefitINR: 213129, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-23', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 495, localPurchaseShare: 88.2, wasteGeneratedKg: 0.44, waterConsumedLiters: 56.5, biodiversityPressureIndex: 6.26, communityLivelihoodBenefitINR: 152806, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-23', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 421, localPurchaseShare: 82.8, wasteGeneratedKg: 0.33, waterConsumedLiters: 41.5, biodiversityPressureIndex: 5.19, communityLivelihoodBenefitINR: 97604, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-24
  { date: '2026-07-24', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2299, localPurchaseShare: 73.5, wasteGeneratedKg: 0.65, waterConsumedLiters: 89.2, biodiversityPressureIndex: 2.85, communityLivelihoodBenefitINR: 253464, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-24', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 619, localPurchaseShare: 80.7, wasteGeneratedKg: 0.31, waterConsumedLiters: 61.4, biodiversityPressureIndex: 7.40, communityLivelihoodBenefitINR: 174836, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-24', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 353, localPurchaseShare: 75.3, wasteGeneratedKg: 0.35, waterConsumedLiters: 47.1, biodiversityPressureIndex: 4.04, communityLivelihoodBenefitINR: 74426, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-25
  { date: '2026-07-25', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2477, localPurchaseShare: 71.5, wasteGeneratedKg: 0.72, waterConsumedLiters: 106.6, biodiversityPressureIndex: 3.59, communityLivelihoodBenefitINR: 265658, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-25', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 579, localPurchaseShare: 85.6, wasteGeneratedKg: 0.43, waterConsumedLiters: 52.6, biodiversityPressureIndex: 7.81, communityLivelihoodBenefitINR: 173468, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-25', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 153, localPurchaseShare: 84.2, wasteGeneratedKg: 0.39, waterConsumedLiters: 49.2, biodiversityPressureIndex: 5.60, communityLivelihoodBenefitINR: 36071, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-26
  { date: '2026-07-26', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1359, localPurchaseShare: 79.1, wasteGeneratedKg: 0.77, waterConsumedLiters: 98.6, biodiversityPressureIndex: 3.61, communityLivelihoodBenefitINR: 161245, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-26', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 1090, localPurchaseShare: 92.3, wasteGeneratedKg: 0.43, waterConsumedLiters: 60.5, biodiversityPressureIndex: 7.26, communityLivelihoodBenefitINR: 352124, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-26', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 192, localPurchaseShare: 77.9, wasteGeneratedKg: 0.21, waterConsumedLiters: 36.5, biodiversityPressureIndex: 3.05, communityLivelihoodBenefitINR: 41879, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-27
  { date: '2026-07-27', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1698, localPurchaseShare: 74.3, wasteGeneratedKg: 0.70, waterConsumedLiters: 108.0, biodiversityPressureIndex: 2.96, communityLivelihoodBenefitINR: 189242, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-27', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 1001, localPurchaseShare: 85.1, wasteGeneratedKg: 0.35, waterConsumedLiters: 52.4, biodiversityPressureIndex: 7.37, communityLivelihoodBenefitINR: 298147, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-27', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 263, localPurchaseShare: 84.4, wasteGeneratedKg: 0.38, waterConsumedLiters: 46.0, biodiversityPressureIndex: 5.41, communityLivelihoodBenefitINR: 62152, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-28
  { date: '2026-07-28', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1960, localPurchaseShare: 73.2, wasteGeneratedKg: 0.73, waterConsumedLiters: 104.9, biodiversityPressureIndex: 3.44, communityLivelihoodBenefitINR: 215208, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-28', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 498, localPurchaseShare: 86.2, wasteGeneratedKg: 0.37, waterConsumedLiters: 59.4, biodiversityPressureIndex: 6.42, communityLivelihoodBenefitINR: 150246, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-28', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 339, localPurchaseShare: 83.4, wasteGeneratedKg: 0.25, waterConsumedLiters: 45.2, biodiversityPressureIndex: 5.22, communityLivelihoodBenefitINR: 79163, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-29
  { date: '2026-07-29', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 2066, localPurchaseShare: 66.5, wasteGeneratedKg: 0.87, waterConsumedLiters: 102.7, biodiversityPressureIndex: 4.07, communityLivelihoodBenefitINR: 206083, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-29', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 741, localPurchaseShare: 84.5, wasteGeneratedKg: 0.32, waterConsumedLiters: 41.3, biodiversityPressureIndex: 8.09, communityLivelihoodBenefitINR: 219150, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-29', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 225, localPurchaseShare: 80.3, wasteGeneratedKg: 0.39, waterConsumedLiters: 45.2, biodiversityPressureIndex: 4.45, communityLivelihoodBenefitINR: 50588, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },

  // 2026-07-30
  { date: '2026-07-30', destinationZone: 'Old Town Heritage Zone', destinationId: 'old-town-heritage-zone', visitorCount: 1343, localPurchaseShare: 71.7, wasteGeneratedKg: 0.69, waterConsumedLiters: 96.5, biodiversityPressureIndex: 3.68, communityLivelihoodBenefitINR: 144439, primaryDataSourceAgency: 'Bhubaneswar Municipal Corporation (BMC)', verificationStatus: 'Verified - Smart City IoT & Ticket Feed' },
  { date: '2026-07-30', destinationZone: 'Chilika Eco-Lagoon Reserve', destinationId: 'chilika-eco-lagoon-reserve', visitorCount: 883, localPurchaseShare: 94.2, wasteGeneratedKg: 0.46, waterConsumedLiters: 42.8, biodiversityPressureIndex: 8.01, communityLivelihoodBenefitINR: 291125, primaryDataSourceAgency: 'Chilika Development Authority (CDA)', verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit' },
  { date: '2026-07-30', destinationZone: 'Chandaka Nature Sanctuary', destinationId: 'chandaka-nature-sanctuary', visitorCount: 335, localPurchaseShare: 75.9, wasteGeneratedKg: 0.31, waterConsumedLiters: 41.6, biodiversityPressureIndex: 5.66, communityLivelihoodBenefitINR: 71194, primaryDataSourceAgency: 'Odisha Forest Department', verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits' },
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Discover Verified Zones',
    shortDesc: 'Find vetted eco-destinations in Odisha',
    description: 'Explore destinations monitored continuously for visitor carrying capacity, local purchasing capture, and low waste footprint across Old Town, Chilika, and Chandaka.',
    icon: 'Compass',
    badge: 'Audited Biospheres',
    actionHint: 'Browse destination ledger scores & certifications',
  },
  {
    step: '02',
    title: 'Choose Lower-Impact Trails',
    shortDesc: 'Select verified regenerative stays & eco-tours',
    description: 'Book certified temple heritage walks, solar boat lagoon safaris, and zero-plastic forest trails that minimize municipal water draw and preserve wildlife corridors.',
    icon: 'TrendingDown',
    badge: 'Carbon & Water Caps',
    actionHint: 'Compare verified impact scores in real-time',
  },
  {
    step: '03',
    title: 'Track Your Impact On-Chain',
    shortDesc: 'Follow your tourism rupees on the open ledger',
    description: 'Track how visitor ticketing directly funds dolphin protection wardens, temple precinct restoration, and indigenous elephant patrol guides.',
    icon: 'ShieldCheck',
    badge: 'Open Ledger Records',
    actionHint: 'Inspect audit receipts & validator signatures',
  },
  {
    step: '04',
    title: 'Empower Local Communities',
    shortDesc: 'Support sustainable livelihoods & conservation',
    description: 'Over 80% of expenditures are captured locally by indigenous boatmen cooperatives, forest trackers, and regional artisan guilds.',
    icon: 'Users',
    badge: 'Direct Dividend Flow',
    actionHint: 'Unlock community impact certificates',
  },
];

export const communityPillars: CommunityPillar[] = [
  {
    id: 'pillar-1',
    title: 'Local Boatmen & Artisan Guilds',
    tagline: 'Direct wealth retention for Odisha lake & temple communities',
    description: 'Connecting tourists directly with Chilika boatmen federations, Old Town bell-metal/stone sculptors, and heritage weavers, eliminating exploitative middlemen.',
    allocationPercent: 42,
    icon: 'Store',
    metrics: [
      { label: 'Local Wage Retention', value: '87.8%' },
      { label: 'Independent Micro-Grants', value: '184 funded' },
      { label: 'Avg Income Boost', value: '+46%' },
    ],
    caseStudy: {
      location: 'Satapada Eco-Boatmen Cooperative, Chilika',
      story: 'Visitor levies financed four-stroke outboard retrofits for 120 traditional fishing families, cutting fuel pollution in dolphin nurseries while doubling daily guide earnings.',
      quote: 'Eco-tourism with fair shares allows our children to study in regional colleges while safeguarding our sacred lagoon.',
      author: 'Rabindra Jena, Boat Federation Lead',
    },
  },
  {
    id: 'pillar-2',
    title: 'Dolphin & Elephant Wildlife Patrols',
    tagline: 'Funding wildlife wardens, anti-poaching & habitat safety',
    description: 'Direct disbursements ensure Odisha Forest Department wildlife wardens and community elephant trackers receive guaranteed wages and telemetry gear.',
    allocationPercent: 30,
    icon: 'TreePine',
    metrics: [
      { label: 'Protected Corridor Hectares', value: '19,300 ha' },
      { label: 'Elephant Patrol Hours', value: '28,400 hrs' },
      { label: 'Dolphin Sightings Up', value: '+38%' },
    ],
    caseStudy: {
      location: 'Chandaka-Dampara Forest Ranger Station',
      story: 'Community trackers use GPS collar alerts and solar boundary lights to guide elephant herds safely across agricultural fringes into Kumarkhunti wetlands.',
      quote: 'Where man-animal conflict once peaked, community eco-watchers now protect the herd with dignity and pride.',
      author: 'Santosh Behera, Head Wildlife Guard',
    },
  },
  {
    id: 'pillar-3',
    title: 'Circular Waste & Sacred Tank Water',
    tagline: 'Zero single-use plastic and sacred water revitalization',
    description: 'Tourism fees construct decentralized organic floral composting in Old Town and solar-powered clean water filtration for wetland visitors.',
    allocationPercent: 16,
    icon: 'Recycle',
    metrics: [
      { label: 'Temple Flower Waste Upcycled', value: '42 Tons/Mo' },
      { label: 'Plastic Banned & Diverted', value: '98.4%' },
      { label: 'Water Conserved Daily', value: '65,000 L' },
    ],
    caseStudy: {
      location: 'Bindu Sagar Heritage Tank Restoration, Old Town',
      story: 'Automated organic waste bio-digesters convert daily temple offerings into organic incense and fertilizers, protecting sacred groundwater purity.',
      quote: 'Clean water is the lifeline of our heritage. Smart sensors keep our ancient ponds alive.',
      author: 'Priyamvada Dash, Heritage Conservationist',
    },
  },
  {
    id: 'pillar-4',
    title: 'Community Scholarships & Heritage Skills',
    tagline: 'Youth eco-guide certification and Odissi handicraft training',
    description: 'Dedicated funds provide accredited environmental biology scholarships, multilingual guide training, and preservation of Kalinga architecture crafts.',
    allocationPercent: 12,
    icon: 'GraduationCap',
    metrics: [
      { label: 'Youth Guide Certifications', value: '240 grads' },
      { label: 'Artisan Heritage Stipends', value: '165 awarded' },
      { label: 'Eco-Education Camps', value: '52 conducted' },
    ],
    caseStudy: {
      location: 'Mangalajodi Birding Academy, Chilika',
      story: 'Transformed former bird poachers into international bird-watching guides who now train the next generation of youth naturalists.',
      quote: 'Our binoculars replaced catapults. Now the world comes to learn from us.',
      author: 'Kishore Samal, Master Bird Guide',
    },
  },
];

export const verificationRecords: VerificationRecord[] = [
  {
    id: 'audit-bmc',
    source: 'Bhubaneswar Municipal Corporation (BMC)',
    sourceType: 'Smart City IoT & Municipal Ticket Feed',
    verificationStatus: 'Verified - Smart City IoT & Ticket Feed',
    lastUpdated: 'July 30, 2026',
    validatorNodes: 32,
    cryptographicSignature: 'sha256:8b4f179c321de4a670fa982bc19448a31e84d29a0092bf3421ad87e21a48c901',
    independentAuditor: 'Bhubaneswar Smart City Tech Oracle',
    complianceStandard: 'ISO 37122 Smart Sustainable Cities / Heritage Act',
    locationCovered: 'Old Town Heritage Zone (Bhubaneswar)',
  },
  {
    id: 'audit-cda',
    source: 'Chilika Development Authority (CDA)',
    sourceType: 'Ramsar Wetland Entry Gate & Boat Fleet Audit',
    verificationStatus: 'Verified - Entry Gate & Boat Fleet Audit',
    lastUpdated: 'July 30, 2026',
    validatorNodes: 28,
    cryptographicSignature: 'sha256:f12a99c04de841b53e7789012a4db609fca91845bb02e779a12c84918e77a284',
    independentAuditor: 'Ramsar Wetland Biosphere Monitoring Board',
    complianceStandard: 'Ramsar Convention Res. XIII.18 / Eco-Tourism Guidelines',
    locationCovered: 'Chilika Eco-Lagoon Reserve (Puri/Khurda/Ganjam)',
  },
  {
    id: 'audit-ofd',
    source: 'Odisha Forest Department',
    sourceType: 'Wildlife Field Logs & Deras Camp Audits',
    verificationStatus: 'Verified - Wildlife Field Logs & Camp Audits',
    lastUpdated: 'July 30, 2026',
    validatorNodes: 24,
    cryptographicSignature: 'sha256:3d7b88902c448a127f809931e9cbf012ea88049103e67129bcdd1048f32190ab',
    independentAuditor: 'State Wildlife Board & Elephant Taskforce',
    complianceStandard: 'Wildlife Protection Act 1972 / Eco-Sensitive Zone Norms',
    locationCovered: 'Chandaka Nature Sanctuary (Dampara Reserve)',
  },
];

export const recentLedgerTransactions: LedgerTransaction[] = [
  {
    id: 'TX-BMC-8821',
    timestamp: '8 mins ago',
    destination: 'Old Town Heritage Zone',
    activityType: 'Ekamra Kshetra Heritage Walk & Stone Craft Tour',
    amountINR: 1400,
    communityShareINR: 1076.60,
    conservationFundINR: 323.40,
    status: 'Verified',
    txHash: '0xbmc...7102',
    sourceAgency: 'Bhubaneswar Municipal Corporation (BMC)',
  },
  {
    id: 'TX-CDA-9402',
    timestamp: '22 mins ago',
    destination: 'Chilika Eco-Lagoon Reserve',
    activityType: 'Satapada Dolphin Safe Solar Boat Pass',
    amountINR: 2800,
    communityShareINR: 2581.60,
    conservationFundINR: 218.40,
    status: 'Settled',
    txHash: '0xcda...4891',
    sourceAgency: 'Chilika Development Authority (CDA)',
  },
  {
    id: 'TX-OFD-5519',
    timestamp: '45 mins ago',
    destination: 'Chandaka Nature Sanctuary',
    activityType: 'Deras Eco-Trail & Elephant Corridor Safari',
    amountINR: 1200,
    communityShareINR: 1017.60,
    conservationFundINR: 182.40,
    status: 'Audited',
    txHash: '0xofd...3390',
    sourceAgency: 'Odisha Forest Department',
  },
  {
    id: 'TX-CDA-9401',
    timestamp: '1 hour ago',
    destination: 'Chilika Eco-Lagoon Reserve',
    activityType: 'Mangalajodi Birding Co-op Guided Excursion',
    amountINR: 2200,
    communityShareINR: 1980.00,
    conservationFundINR: 220.00,
    status: 'Verified',
    txHash: '0xcda...1944',
    sourceAgency: 'Chilika Development Authority (CDA)',
  },
  {
    id: 'TX-BMC-8820',
    timestamp: '2 hours ago',
    destination: 'Old Town Heritage Zone',
    activityType: 'Bindu Sagar Sacred Pond Heritage Pass',
    amountINR: 850,
    communityShareINR: 629.00,
    conservationFundINR: 221.00,
    status: 'Settled',
    txHash: '0xbmc...9942',
    sourceAgency: 'Bhubaneswar Municipal Corporation (BMC)',
  },
];

// Revenue distribution breakdown matching the Odisha ecotourism governance model
export const revenueDistribution = [
  { name: 'Local Boatmen, Guides & Artisans', value: 42, color: '#16a34a' },
  { name: 'Dolphin & Elephant Habitat Wardens', value: 30, color: '#0d9488' },
  { name: 'Circular Waste & Tank Water Purification', value: 16, color: '#0284c7' },
  { name: 'Community Scholarships & Guide Academy', value: 12, color: '#f59e0b' },
];
