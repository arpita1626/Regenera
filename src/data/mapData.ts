import oldTownImg from '../assets/images/old_town_heritage_1787303539002.jpg';
import chilikaImg from '../assets/images/chilika_eco_lagoon_1787303554806.jpg';
import chandakaImg from '../assets/images/chandaka_sanctuary_1787303568390.jpg';

export type MapMetricLayer =
  | 'tourist-pressure'
  | 'sustainability-score'
  | 'community-benefit'
  | 'carrying-capacity';

export type PressureStatus = 'Low' | 'Moderate' | 'High';

export interface SustainabilityMetricBreakdown {
  environmentalHealth: number; // 0 - 100
  biodiversityPressure: number; // 0 - 100 (higher means healthier/less pressure)
  waterUsage: number; // 0 - 100 (higher means conservation efficiency)
  wasteManagement: number; // 0 - 100 (higher means better circular recycling)
  carbonTransportImpact: number; // 0 - 100 (higher means lower emissions)
}

export interface CommunityBenefitBreakdown {
  localEmployment: number; // 0 - 100
  localBusinessRevenue: number; // 0 - 100
  communityParticipation: number; // 0 - 100
  conservationFunding: number; // 0 - 100
  tourismRevenueRetainedLocally: number; // percentage (e.g., 87.8%)
}

export interface MapDestination {
  id: string;
  name: string;
  odishaNameNative?: string;
  region: string;
  district: string;
  category: 'Wetland & Lagoon' | 'Living Cultural Heritage' | 'Wildlife Forest Sanctuary';
  image: string;
  tagline: string;
  
  // Coordinates for the SVG Map (percentages 0-100 relative to SVG viewBox)
  mapCoordinates: {
    x: number; // percentage width
    y: number; // percentage height
    labelAnchor: 'top' | 'bottom' | 'left' | 'right';
  };
  
  // Real-world Geo Coordinates
  geo: {
    lat: number;
    lng: number;
  };

  // 1. Carrying Capacity
  carryingCapacity: {
    currentVisitors: number;
    maxSustainableCapacity: number;
    capacityUsedPercent: number;
    pressureStatus: PressureStatus;
    pressureScore: number; // 0 - 100
    peakWindow: string;
    recommendedArrival: string;
  };

  // 2. Sustainability Score
  sustainability: {
    score: number; // 0 - 100
    breakdown: SustainabilityMetricBreakdown;
    keyEcologicalFeature: string;
  };

  // 3. Community Benefit Rating
  communityBenefit: {
    score: number; // 0 - 100
    breakdown: CommunityBenefitBreakdown;
    directHouseholdsSupported: number;
    cooperativesCount: number;
  };

  // Why this matters explanation
  whyThisMatters: string;
  practicalTips: string[];

  // Data Transparency & Oracle
  transparency: {
    dataSource: string;
    verificationStatus: 'Verified' | 'Pending verification';
    lastUpdated: string;
    validatorAgency: string;
    isDemoData: boolean; // Demo Data — Not Real-Time
    dataHash: string;
  };
}

export const mapDestinations: MapDestination[] = [
  {
    id: 'chilika-eco-lagoon',
    name: 'Chilika Eco-Lagoon',
    odishaNameNative: 'ଚିଲିକା ହ୍ରଦ',
    region: 'Puri, Khurda & Ganjam Coastal Belt',
    district: 'Puri / Ganjam',
    category: 'Wetland & Lagoon',
    image: chilikaImg,
    tagline: 'Asia’s largest brackish lagoon & Ramsar wetland sanctuary',

    mapCoordinates: {
      x: 58.5,
      y: 67.5,
      labelAnchor: 'bottom',
    },

    geo: {
      lat: 19.7167,
      lng: 85.3167,
    },

    carryingCapacity: {
      currentVisitors: 680,
      maxSustainableCapacity: 2500,
      capacityUsedPercent: 27,
      pressureStatus: 'Low',
      pressureScore: 42,
      peakWindow: 'Nov – Feb (Winter Bird Season)',
      recommendedArrival: '06:00 AM – 09:00 AM (Calm water, minimal dolphin stress)',
    },

    sustainability: {
      score: 86,
      breakdown: {
        environmentalHealth: 88,
        biodiversityPressure: 84, // high eco resilience
        waterUsage: 89,
        wasteManagement: 85,
        carbonTransportImpact: 84,
      },
      keyEcologicalFeature: 'Protected Irrawaddy dolphin breeding corridor & zero-emission electric boat pilot zone.',
    },

    communityBenefit: {
      score: 82,
      breakdown: {
        localEmployment: 88,
        localBusinessRevenue: 84,
        communityParticipation: 86,
        conservationFunding: 78,
        tourismRevenueRetainedLocally: 87.8,
      },
      directHouseholdsSupported: 420,
      cooperativesCount: 14,
    },

    whyThisMatters:
      'Chilika is a delicate Ramsar wetland. When you visit during low-pressure windows and choose community-regulated boatmen guilds, you directly finance mangrove sapling bio-shields while preventing motorboat noise stress on endangered Irrawaddy dolphins.',

    practicalTips: [
      'Choose community electric catamarans from Satapada or Mangalajodi cooperatives.',
      'Refill bottles at CDA filtered kiosks to maintain the zero-plastic lagoon charter.',
      'Purchase dried fish & local handicraft directly from SHG women pavilions.',
    ],

    transparency: {
      dataSource: 'Chilika Development Authority (CDA) & Ecotourism Registry Feed',
      verificationStatus: 'Verified',
      lastUpdated: '22 Aug 2026',
      validatorAgency: 'Chilika Development Authority (CDA)',
      isDemoData: true,
      dataHash: '0x8f2a...c4e9',
    },
  },
  {
    id: 'old-town-heritage-zone',
    name: 'Old Town Heritage Zone',
    odishaNameNative: 'ପୁରୁଣା ଭୁବନେଶ୍ୱର',
    region: 'Ekamra Kshetra, Bhubaneswar',
    district: 'Khurda',
    category: 'Living Cultural Heritage',
    image: oldTownImg,
    tagline: '7th-century Kalinga temple architecture & sacred water tanks',

    mapCoordinates: {
      x: 64.8,
      y: 53.8,
      labelAnchor: 'right',
    },

    geo: {
      lat: 20.2435,
      lng: 85.8322,
    },

    carryingCapacity: {
      currentVisitors: 1750,
      maxSustainableCapacity: 4000,
      capacityUsedPercent: 44,
      pressureStatus: 'Moderate',
      pressureScore: 58,
      peakWindow: 'Maha Shivaratri & Winter Evenings',
      recommendedArrival: '06:30 AM – 09:00 AM or 05:30 PM (Evening Sandhya Aarti)',
    },

    sustainability: {
      score: 76,
      breakdown: {
        environmentalHealth: 74,
        biodiversityPressure: 72,
        waterUsage: 78,
        wasteManagement: 75,
        carbonTransportImpact: 81,
      },
      keyEcologicalFeature: 'Bindu Sagar sacred tank rejuvenation & pedestrianized heritage battery-shuttle corridor.',
    },

    communityBenefit: {
      score: 75,
      breakdown: {
        localEmployment: 79,
        localBusinessRevenue: 76,
        communityParticipation: 73,
        conservationFunding: 84,
        tourismRevenueRetainedLocally: 72.8,
      },
      directHouseholdsSupported: 680,
      cooperativesCount: 9,
    },

    whyThisMatters:
      'Ancient sandstone structures require sensitive footfall control to prevent micro-vibrations and surface erosion. Walking the designated heritage loops channels visitor spending directly to hereditary stone carvers, traditional brass workers, and eco-restoration of sacred water bodies.',

    practicalTips: [
      'Use the Bhubaneswar Smart City EV shuttle to minimize vehicular vibration near 1000-year-old masonry.',
      'Hire verified heritage storytelling guides who are accredited by the tourism department.',
      'Respect sanctum photo restrictions to preserve sacred living traditions.',
    ],

    transparency: {
      dataSource: 'Bhubaneswar Smart City IoT & Municipal Corporation (BMC) Feed',
      verificationStatus: 'Verified',
      lastUpdated: '22 Aug 2026',
      validatorAgency: 'Bhubaneswar Municipal Corporation (BMC)',
      isDemoData: true,
      dataHash: '0x1c83...92a1',
    },
  },
  {
    id: 'chandaka-nature-sanctuary',
    name: 'Chandaka Nature Sanctuary',
    odishaNameNative: 'ଚନ୍ଦକା ଡମପଡ଼ା ଅଭୟାରଣ୍ୟ',
    region: 'Khurda & Cuttack Buffer Zone',
    district: 'Khurda',
    category: 'Wildlife Forest Sanctuary',
    image: chandakaImg,
    tagline: '193 sq km deciduous elephant reserve & Deras dam catchment',

    mapCoordinates: {
      x: 62.0,
      y: 49.5,
      labelAnchor: 'left',
    },

    geo: {
      lat: 20.3700,
      lng: 85.7400,
    },

    carryingCapacity: {
      currentVisitors: 280,
      maxSustainableCapacity: 1200,
      capacityUsedPercent: 23,
      pressureStatus: 'Low',
      pressureScore: 24,
      peakWindow: 'Dec – Jan (Winter School Safaris)',
      recommendedArrival: '06:00 AM (Bird canopy trail) or 03:30 PM (Deras Dam watchtower sunset)',
    },

    sustainability: {
      score: 92,
      breakdown: {
        environmentalHealth: 94,
        biodiversityPressure: 93, // extremely high protection
        waterUsage: 90,
        wasteManagement: 91,
        carbonTransportImpact: 92,
      },
      keyEcologicalFeature: 'Asian elephant migratory corridor restoration & zero-plastic forest watchtowers.',
    },

    communityBenefit: {
      score: 88,
      breakdown: {
        localEmployment: 92,
        localBusinessRevenue: 85,
        communityParticipation: 89,
        conservationFunding: 92,
        tourismRevenueRetainedLocally: 81.8,
      },
      directHouseholdsSupported: 210,
      cooperativesCount: 6,
    },

    whyThisMatters:
      'Chandaka forms the green lungs and elephant refuge of urban Odisha. With footfall capped strictly at sustainable levels, eco-pass fees fund solar-powered water holes, camera trap networks, and continuous anti-poaching patrols staffed by local indigenous rangers.',

    practicalTips: [
      'Book morning guided bird walks with local tribal naturalists at the Godibari gate.',
      'Keep noise to an absolute minimum near Deras and Jhumka water reservoirs.',
      'Stay at the community-managed eco-cottages for authentic local organic meals.',
    ],

    transparency: {
      dataSource: 'Odisha Forest & Wildlife Department E-Pass Registry',
      verificationStatus: 'Verified',
      lastUpdated: '22 Aug 2026',
      validatorAgency: 'Odisha Forest & Wildlife Department',
      isDemoData: true,
      dataHash: '0x4d9b...e712',
    },
  },
];
