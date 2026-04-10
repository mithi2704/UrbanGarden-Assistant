export type CareLevel = 'Easy' | 'Medium' | 'Hard';
export type Sunlight = 'low' | 'medium' | 'high';
export type SpaceType = 'indoor' | 'balcony' | 'terrace';

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  careLevel: CareLevel;
  wateringFrequency: string;
  sunlight: Sunlight;
  space: SpaceType[];
  tags: string[];
  health: number;
  nextWatering: string;
  soil: string;
  temperature: string;
  humidity: string;
  description: string;
  tips: string[];
  careGuide: {
    watering: string;
    sunlight: string;
    fertilizer: string;
    pruning: string;
  };
}

export const plantsData: Plant[] = [
  {
    id: '1',
    name: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    image: 'https://images.unsplash.com/photo-1700479320988-734553e7335f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    careLevel: 'Easy',
    wateringFrequency: 'Every 7–10 days',
    sunlight: 'medium',
    space: ['indoor'],
    tags: ['Air Purifying', 'Low Maintenance', 'Tropical'],
    health: 95,
    nextWatering: '2 days',
    soil: 'Well-draining potting mix',
    temperature: '65–85°F',
    humidity: '60–80%',
    description: 'The Monstera Deliciosa is a stunning tropical plant known for its dramatic split leaves. Perfect for brightening up indoor spaces with bold, jungle-inspired greenery.',
    tips: [
      'Clean leaves regularly with a damp cloth to remove dust',
      'Rotate plant every month for even, balanced growth',
      'Mist leaves in dry weather conditions to boost humidity',
      'Watch for yellowing leaves – may indicate overwatering',
    ],
    careGuide: {
      watering: 'Water thoroughly when top 2 inches of soil feel dry. Reduce watering in winter months. Always use room-temperature water.',
      sunlight: 'Bright indirect light works best. Avoid direct afternoon sun which can scorch the beautiful leaves.',
      fertilizer: 'Apply balanced liquid fertilizer monthly during spring and summer growing season.',
      pruning: 'Remove yellow or dead leaves to encourage healthy new growth and maintain shape.',
    }
  },
  {
    id: '2',
    name: 'Succulent Collection',
    scientificName: 'Echeveria spp.',
    image: 'https://images.unsplash.com/photo-1523856963265-4ea0185881bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    careLevel: 'Easy',
    wateringFrequency: 'Every 14–21 days',
    sunlight: 'high',
    space: ['balcony', 'indoor'],
    tags: ['Drought Tolerant', 'Decorative', 'Beginner Friendly'],
    health: 88,
    nextWatering: '7 days',
    soil: 'Cactus/succulent mix',
    temperature: '60–80°F',
    humidity: '10–40%',
    description: 'Succulents are beautiful, low-maintenance plants that store water in their thick, fleshy leaves. Perfect for busy urban gardeners who want beauty without hassle.',
    tips: [
      'Always use well-draining soil to prevent root rot',
      'Ensure pots have adequate drainage holes',
      'Water at the base, not on leaves or rosette',
      'Plenty of bright sunlight is key to vibrant colors',
    ],
    careGuide: {
      watering: 'Water deeply but infrequently. Let soil dry completely between waterings. Less is more.',
      sunlight: 'Full sun to bright indirect light. At least 6 hours of sunlight daily for best color.',
      fertilizer: 'Light fertilization during growing season only. Avoid over-fertilizing.',
      pruning: 'Remove dead leaves from the base of the rosette to prevent rot.',
    }
  },
  {
    id: '3',
    name: 'Fresh Herb Garden',
    scientificName: 'Ocimum basilicum',
    image: 'https://images.unsplash.com/photo-1650732347526-3afd0ab26282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    careLevel: 'Medium',
    wateringFrequency: 'Every 2–3 days',
    sunlight: 'high',
    space: ['balcony', 'terrace', 'indoor'],
    tags: ['Edible', 'Aromatic', 'Kitchen Garden'],
    health: 78,
    nextWatering: 'Tomorrow',
    soil: 'Rich, moist potting soil',
    temperature: '70–85°F',
    humidity: '40–60%',
    description: 'Grow your own fresh herbs! Basil, mint, and cilantro are perfect for urban kitchen gardens and add incredible flavor to your everyday cooking.',
    tips: [
      'Pinch flowers off to keep the plant producing leaves',
      'Harvest from the top to encourage bushy growth',
      'Keep soil consistently moist but not waterlogged',
      'Position in a sunny windowsill or balcony for best results',
    ],
    careGuide: {
      watering: 'Water regularly to keep soil moist but never waterlogged. Check daily in summer.',
      sunlight: 'Full sun preferred, minimum 6–8 hours daily for best flavor and growth.',
      fertilizer: 'Light organic fertilizer every 2–3 weeks during growing season.',
      pruning: 'Regularly pinch tips to prevent bolting and encourage leafy, bushy growth.',
    }
  },
  {
    id: '4',
    name: 'English Lavender',
    scientificName: 'Lavandula angustifolia',
    image: 'https://images.unsplash.com/photo-1657421873079-ec90d5bdae5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    careLevel: 'Easy',
    wateringFrequency: 'Every 7–14 days',
    sunlight: 'high',
    space: ['balcony', 'terrace'],
    tags: ['Aromatic', 'Drought Tolerant', 'Pollinator'],
    health: 92,
    nextWatering: '5 days',
    soil: 'Sandy, well-draining soil',
    temperature: '60–75°F',
    humidity: '30–50%',
    description: 'Lavender brings beautiful purple blooms and a calming, therapeutic fragrance to your urban garden. Bees and butterflies absolutely love it!',
    tips: [
      'Plant in a south-facing position for maximum sunlight',
      'Avoid overwatering – lavender prefers dry conditions',
      'Prune after flowering to maintain compact shape',
      'Great for dried flower arrangements and sachets',
    ],
    careGuide: {
      watering: 'Allow soil to dry between waterings. Very drought tolerant once established.',
      sunlight: 'Full sun is essential. Minimum 6–8 hours daily for blooming.',
      fertilizer: 'Light fertilization in spring only. Too much fertilizer reduces fragrance.',
      pruning: 'Prune by one-third after flowering each season to maintain shape.',
    }
  },
  {
    id: '5',
    name: 'Cherry Tomatoes',
    scientificName: 'Solanum lycopersicum',
    image: 'https://images.unsplash.com/photo-1759832068487-3dd88411d187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    careLevel: 'Medium',
    wateringFrequency: 'Daily',
    sunlight: 'high',
    space: ['terrace', 'balcony'],
    tags: ['Edible', 'Fruit', 'Container Friendly'],
    health: 82,
    nextWatering: 'Today',
    soil: 'Rich potting mix with compost',
    temperature: '65–85°F',
    humidity: '50–70%',
    description: 'Grow your own delicious cherry tomatoes on your terrace or balcony. Nothing beats the sweet, fresh taste of homegrown tomatoes picked right from your garden!',
    tips: [
      'Use a large container (min 5 gallons) for best results',
      'Provide support with stakes or tomato cages',
      'Pinch off suckers for better fruit production',
      'Water consistently to prevent blossom end rot',
    ],
    careGuide: {
      watering: 'Water consistently and deeply, keeping soil evenly moist. Inconsistent watering causes cracking.',
      sunlight: 'Full sun required. At least 8+ hours daily for best fruit production and flavor.',
      fertilizer: 'Weekly liquid fertilizer during fruiting season for maximum yield.',
      pruning: 'Remove suckers and lower leaves for better air circulation and fruit focus.',
    }
  },
  {
    id: '6',
    name: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    image: 'https://images.unsplash.com/photo-1759301795692-aee3989e4c35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    careLevel: 'Hard',
    wateringFrequency: 'Every 7 days',
    sunlight: 'medium',
    space: ['indoor'],
    tags: ['Statement Plant', 'Air Purifying', 'Tropical'],
    health: 70,
    nextWatering: '3 days',
    soil: 'Well-draining potting mix',
    temperature: '65–75°F',
    humidity: '50–65%',
    description: 'The Fiddle Leaf Fig is a dramatic statement plant with large, violin-shaped leaves. A coveted favorite in modern interior design and upscale spaces.',
    tips: [
      'Avoid moving the plant once it has settled in a spot',
      'Wipe dust from leaves with a damp cloth monthly',
      'Ensure consistent temperature – avoid cold drafts',
      'Brown spots may indicate root rot or low humidity',
    ],
    careGuide: {
      watering: 'Water when top inch of soil is dry. Consistent watering schedule is key to health.',
      sunlight: 'Bright indirect light near a large east or west-facing window is ideal.',
      fertilizer: 'Monthly fertilization with liquid fertilizer during the growing season.',
      pruning: 'Prune only to shape or remove damaged and dead leaves.',
    }
  },
  {
    id: '7',
    name: 'Snake Plant',
    scientificName: 'Dracaena trifasciata',
    image: 'https://images.unsplash.com/photo-1763016940334-5c24ba6ff784?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    careLevel: 'Easy',
    wateringFrequency: 'Every 2–6 weeks',
    sunlight: 'low',
    space: ['indoor'],
    tags: ['Air Purifying', 'Low Light', 'Beginner Friendly'],
    health: 98,
    nextWatering: '14 days',
    soil: 'Fast-draining cactus mix',
    temperature: '60–80°F',
    humidity: '30–50%',
    description: 'The Snake Plant is virtually indestructible and actively purifies the air, converting CO2 to oxygen even at night. The ultimate beginner plant.',
    tips: [
      'Perfect for beginners – very forgiving and resilient',
      'Tolerates low light and irregular watering beautifully',
      'Great for bedrooms due to nighttime oxygen production',
      'Repot when roots start crowding out of the pot',
    ],
    careGuide: {
      watering: 'Extremely drought tolerant. Water only when soil is completely dry. Overwatering is the main risk.',
      sunlight: 'Tolerates low light but grows faster and stays healthier in bright indirect light.',
      fertilizer: 'Fertilize 2–3 times per year during growing season only.',
      pruning: 'Remove dead or damaged leaves at the soil level with clean scissors.',
    }
  },
];

export const weeklyChartData = [
  { day: 'Mon', watered: 3, fertilized: 1, pruned: 0 },
  { day: 'Tue', watered: 2, fertilized: 0, pruned: 1 },
  { day: 'Wed', watered: 4, fertilized: 2, pruned: 0 },
  { day: 'Thu', watered: 3, fertilized: 0, pruned: 0 },
  { day: 'Fri', watered: 5, fertilized: 1, pruned: 2 },
  { day: 'Sat', watered: 2, fertilized: 0, pruned: 1 },
  { day: 'Sun', watered: 6, fertilized: 3, pruned: 1 },
];

export const monthlyData = [
  { month: 'Jan', plants: 4 },
  { month: 'Feb', plants: 5 },
  { month: 'Mar', plants: 7 },
  { month: 'Apr', plants: 6 },
  { month: 'May', plants: 9 },
  { month: 'Jun', plants: 8 },
];

export const healthDistribution = [
  { name: 'Thriving', value: 5, color: '#66BB6A' },
  { name: 'Good', value: 2, color: '#A5D6A7' },
  { name: 'Needs Care', value: 1, color: '#FFA726' },
];

export const reminders = [
  { id: '1', plant: 'Monstera Deliciosa', action: 'Water', time: 'Today, 8:00 AM', icon: '💧', urgent: true },
  { id: '2', plant: 'Herb Garden', action: 'Fertilize', time: 'Today, 5:00 PM', icon: '🌱', urgent: true },
  { id: '3', plant: 'Cherry Tomatoes', action: 'Water', time: 'Tomorrow, 7:00 AM', icon: '💧', urgent: false },
  { id: '4', plant: 'Lavender', action: 'Prune', time: 'Fri, Apr 12', icon: '✂️', urgent: false },
  { id: '5', plant: 'Snake Plant', action: 'Water', time: 'Apr 24', icon: '💧', urgent: false },
];
