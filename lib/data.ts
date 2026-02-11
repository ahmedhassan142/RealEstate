// lib/mockData.ts
import { Property, Agent } from '@/types';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Luxury Villa with Ocean View',
    description: 'Stunning contemporary villa featuring panoramic ocean views, infinity pool, and smart home technology. This exquisite property offers 5 bedrooms, 4 bathrooms, and over 4,500 sqft of luxurious living space with premium finishes throughout.',
    price: 2500000,
    type: 'sale',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4500,
    location: 'Malibu, CA',
    address: '123 Ocean Drive, Malibu, CA 90265',
    features: [
      'Ocean View',
      'Infinity Pool',
      'Smart Home System',
      'Wine Cellar',
      'Home Theater',
      'Gourmet Kitchen',
      'Hardwood Floors',
      'Central Air Conditioning',
      'Security System',
      'Garage (3 cars)'
    ],
    images: [
      '/images/properties/villa.jpg'
    ],
    agent: {
      name: 'Sarah Johnson',
      phone: '(555) 123-4567',
      email: 'sarah@estatepro.com',
      avatar: '/images/agents/sarah.jpg'
    },
    createdAt: '2024-01-15',
    yearBuilt: 2020,
    propertyType: 'Villa',
    lotSize: 12000,
    status: 'Available',
    amenities: [
      'Swimming Pool',
      'Home Gym',
      'Wine Cellar',
      'Home Theater',
      'Outdoor Kitchen',
      'Hot Tub',
      'Fire Pit',
      'Landscaped Garden'
    ],
    nearby: [
      'Malibu Beach (0.5 miles)',
      'Malibu Country Mart (2 miles)',
      'Pepperdine University (3 miles)',
      'Santa Monica (15 miles)',
      'LAX Airport (25 miles)'
    ]
  },
  {
    id: '2',
    title: 'Downtown Penthouse with City Views',
    description: 'Luxurious penthouse in the heart of downtown with breathtaking 360-degree city views. Features floor-to-ceiling windows, private elevator, and rooftop terrace with outdoor kitchen and jacuzzi.',
    price: 3200000,
    type: 'sale',
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3800,
    location: 'New York, NY',
    address: '456 Broadway Avenue, New York, NY 10003',
    features: [
      'City View',
      'Private Elevator',
      'Rooftop Terrace',
      'Smart Home Automation',
      'Concierge Service',
      'Valet Parking',
      'Wine Storage',
      'Home Office',
      'Walk-in Closets',
      'Italian Marble Bathrooms'
    ],
    images: [
      '/images/properties/penthouse.jpg'
    ],
    agent: {
      name: 'Michael Chen',
      phone: '(555) 234-5678',
      email: 'michael@estatepro.com',
      avatar: '/images/agents/michael.jpg'
    },
    createdAt: '2024-02-10',
    yearBuilt: 2019,
    propertyType: 'Penthouse',
    status: 'Available',
    amenities: [
      '24/7 Concierge',
      'Fitness Center',
      'Swimming Pool',
      'Underground Parking',
      'Rooftop Lounge',
      'Business Center',
      'Pet Spa',
      'Package Room'
    ],
    nearby: [
      'Times Square (0.3 miles)',
      'Central Park (1 mile)',
      'Broadway Theaters (0.2 miles)',
      'Subway Station (0.1 miles)',
      'Fifth Avenue Shopping (0.5 miles)'
    ]
  },
  {
    id: '3',
    title: 'Waterfront Family Home with Private Dock',
    description: 'Beautiful waterfront family home featuring a private dock, boat lift, and direct access to the bay. Perfect for boating enthusiasts with updated kitchen, master suite with balcony, and spacious outdoor living areas.',
    price: 1850000,
    type: 'sale',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    location: 'Miami, FL',
    address: '789 Bayview Drive, Miami, FL 33133',
    features: [
      'Waterfront',
      'Private Dock',
      'Boat Lift',
      'Updated Kitchen',
      'Master Suite with Balcony',
      'Home Office',
      'Outdoor Kitchen',
      'Pool with Waterfall',
      'Lush Landscaping',
      'Impact Windows'
    ],
    images: [
      '/images/properties/estate.jpg'
    ],
    agent: {
      name: 'Emily Rodriguez',
      phone: '(555) 345-6789',
      email: 'emily@estatepro.com',
      avatar: '/images/agents/emily.jpg'
    },
    createdAt: '2024-01-28',
    yearBuilt: 2015,
    propertyType: 'House',
    lotSize: 15000,
    status: 'Available',
    amenities: [
      'Private Dock',
      'Swimming Pool',
      'Outdoor Kitchen',
      'Fire Pit',
      'Built-in BBQ',
      'Landscaped Garden',
      'Boat Storage',
      'Outdoor Shower'
    ],
    nearby: [
      'Miami Beach (1 mile)',
      'Bal Harbour Shops (3 miles)',
      'Downtown Miami (4 miles)',
      'Miami International Airport (8 miles)',
      'Lincoln Road Mall (2 miles)'
    ]
  },
  {
    id: '4',
    title: 'Modern Loft in Historic District',
    description: 'Converted industrial loft with exposed brick, high ceilings, and modern finishes. Located in a vibrant historic district with excellent walkability to restaurants, shops, and entertainment.',
    price: 4500,
    type: 'rent',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    location: 'San Francisco, CA',
    address: '101 Market Street, San Francisco, CA 94103',
    features: [
      'Exposed Brick',
      '14-foot Ceilings',
      'Open Floor Plan',
      'Modern Kitchen',
      'City Views',
      'Hardwood Floors',
      'Large Windows',
      'In-unit Laundry',
      'Walk-in Closet',
      'Smart Home Features'
    ],
    images: [
      '/images/properties/loft.jpg'
    ],
    agent: {
      name: 'David Wilson',
      phone: '(555) 456-7890',
      email: 'david@estatepro.com',
      avatar: '/images/agents/david.jpg'
    },
    createdAt: '2024-03-05',
    yearBuilt: 1920,
    propertyType: 'Loft',
    status: 'Available',
    amenities: [
      'Fitness Center',
      'Roof Deck',
      'Concierge',
      'Secure Parking',
      'Package Room',
      'Bike Storage',
      'Pet Friendly',
      'Co-working Space'
    ],
    nearby: [
      'Union Square (0.2 miles)',
      'Ferry Building (0.3 miles)',
      'BART Station (0.1 miles)',
      'Chinatown (0.5 miles)',
      'Financial District (0.4 miles)'
    ]
  },
  {
    id: '5',
    title: 'Luxury Mountain Retreat',
    description: 'Secluded mountain retreat with stunning views, private hiking trails, and luxury amenities. Features include a great room with floor-to-ceiling windows, chef\'s kitchen, and separate guest house.',
    price: 3900000,
    type: 'sale',
    bedrooms: 6,
    bathrooms: 5,
    sqft: 5200,
    location: 'Aspen, CO',
    address: '555 Mountain View Road, Aspen, CO 81611',
    features: [
      'Mountain Views',
      'Private Hiking Trails',
      'Hot Tub',
      'Stone Fireplace',
      'Wine Cellar',
      'Game Room',
      'Guest House',
      'Garage (4 cars)',
      'Ski Room',
      'Solar Panels'
    ],
    images: [
      '/images/properties/luxury.jpg'
    ],
    agent: {
      name: 'Jessica Lee',
      phone: '(555) 567-8901',
      email: 'jessica@estatepro.com',
      avatar: '/images/agents/jessica.jpg'
    },
    createdAt: '2024-02-20',
    yearBuilt: 2018,
    propertyType: 'Estate',
    lotSize: 50000,
    status: 'Available',
    amenities: [
      'Hot Tub',
      'Private Trails',
      'Guest House',
      'Wine Cellar',
      'Home Theater',
      'Game Room',
      'Outdoor Fireplace',
      'Ski Storage'
    ],
    nearby: [
      'Aspen Mountain (5 miles)',
      'Downtown Aspen (10 miles)',
      'Aspen/Pitkin County Airport (15 miles)',
      'Maroon Bells (20 miles)',
      'White River National Forest (on property)'
    ]
  },
  {
    id: '6',
    title: 'Modern Townhouse in Trendy Neighborhood',
    description: 'Newly built townhouse with modern design, energy-efficient features, and rooftop terrace. Located in one of the city\'s most desirable neighborhoods with walkable access to dining and entertainment.',
    price: 2850,
    type: 'rent',
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 2200,
    location: 'Austin, TX',
    address: '222 East 6th Street, Austin, TX 78701',
    features: [
      'Rooftop Terrace',
      'Modern Design',
      'Energy Efficient',
      'Smart Home System',
      'Private Patio',
      'Updated Kitchen',
      'Walk-in Closets',
      'Hardwood Floors',
      'Quartz Countertops',
      'Stainless Steel Appliances'
    ],
    images: [
      '/images/properties/townhouse.jpg'
    ],
    agent: {
      name: 'Robert Martinez',
      phone: '(555) 678-9012',
      email: 'robert@estatepro.com',
      avatar: '/images/agents/robert.jpg'
    },
    createdAt: '2024-03-15',
    yearBuilt: 2022,
    propertyType: 'Townhouse',
    status: 'Available',
    amenities: [
      'Rooftop Terrace',
      'Fitness Center',
      'Swimming Pool',
      'Secure Parking',
      'Pet Park',
      'Package Lockers',
      'EV Charging Stations',
      'Community Lounge'
    ],
    nearby: [
      'Downtown Austin (0.5 miles)',
      'Rainey Street (0.3 miles)',
      'Lady Bird Lake (0.8 miles)',
      'University of Texas (1.5 miles)',
      'Austin Convention Center (0.6 miles)'
    ]
  },
  {
    id: '7',
    title: 'Beachfront Condo with Sunset Views',
    description: 'Luxury beachfront condo with direct beach access, stunning sunset views, and resort-style amenities. Features open floor plan, gourmet kitchen, and expansive balcony overlooking the Pacific.',
    price: 1250000,
    type: 'sale',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    location: 'Santa Monica, CA',
    address: '777 Beach Boulevard, Santa Monica, CA 90401',
    features: [
      'Beachfront',
      'Ocean View',
      'Balcony',
      'Updated Kitchen',
      'Walk-in Closets',
      'Resort Amenities',
      'Beach Access',
      'Fireplace',
      'Hardwood Floors',
      'Stainless Steel Appliances'
    ],
    images: [
      '/images/properties/condo.jpg'
    ],
    agent: {
      name: 'Sarah Johnson',
      phone: '(555) 123-4567',
      email: 'sarah@estatepro.com',
      avatar: '/images/agents/sarah.jpg'
    },
    createdAt: '2024-02-28',
    yearBuilt: 2017,
    propertyType: 'Condo',
    status: 'Available',
    amenities: [
      'Infinity Pool',
      'Fitness Center',
      'Spa & Sauna',
      'Beach Access',
      'Concierge',
      'Valet Parking',
      'Business Center',
      'Pet Friendly'
    ],
    nearby: [
      'Santa Monica Pier (0.5 miles)',
      'Third Street Promenade (0.3 miles)',
      'Venice Beach (2 miles)',
      'LAX Airport (8 miles)',
      'Getty Center (6 miles)'
    ]
  },
  {
    id: '8',
    title: 'Historic Victorian with Modern Updates',
    description: 'Beautifully restored Victorian home with modern updates while preserving historic charm. Features original hardwood floors, stained glass windows, chef\'s kitchen, and landscaped garden.',
    price: 1950000,
    type: 'sale',
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 3400,
    location: 'Boston, MA',
    address: '888 Commonwealth Avenue, Boston, MA 02215',
    features: [
      'Historic Architecture',
      'Modern Kitchen',
      'Landscaped Garden',
      'Original Hardwood Floors',
      'Stained Glass Windows',
      'Updated Systems',
      'Walkable Location',
      'Fireplace',
      'Built-in Bookshelves',
      'Wraparound Porch'
    ],
    images: [
      '/images/properties/victorian.jpg'
    ],
    agent: {
      name: 'Michael Chen',
      phone: '(555) 234-5678',
      email: 'michael@estatepro.com',
      avatar: '/images/agents/michael.jpg'
    },
    createdAt: '2024-03-10',
    yearBuilt: 1890,
    propertyType: 'Victorian',
    lotSize: 8000,
    status: 'Available',
    amenities: [
      'Landscaped Garden',
      'Covered Patio',
      'Workshop',
      'Storage Shed',
      'Off-street Parking',
      'Fenced Yard',
      'Outdoor Lighting',
      'Irrigation System'
    ],
    nearby: [
      'Boston University (0.5 miles)',
      'Fenway Park (1 mile)',
      'Green Line T Stop (0.3 miles)',
      'Back Bay (1.5 miles)',
      'Boston Common (2 miles)'
    ]
  }
];

export const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Senior Real Estate Agent',
    experience: '12 years',
    phone: '(555) 123-4567',
    email: 'sarah@estatepro.com',
    avatar: '/images/agents/sarah.jpg',
    propertiesSold: 245,
    specialty: ['Luxury Homes', 'Waterfront Properties', 'Investment Properties'],
    bio: 'With over 12 years of experience in luxury real estate, Sarah has established herself as a top producer in coastal properties. She specializes in high-end residential properties and has consistently exceeded client expectations through her dedication and market knowledge.',
    rating: 4.9,
    languages: ['English', 'Spanish'],
    certifications: ['CRS', 'ABR', 'Luxury Home Specialist']
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Commercial Director',
    experience: '15 years',
    phone: '(555) 234-5678',
    email: 'michael@estatepro.com',
    avatar: '/images/agents/michael.jpg',
    propertiesSold: 180,
    specialty: ['Commercial Properties', 'Investment', 'Development'],
    bio: 'Michael leads our commercial division with extensive experience in office spaces, retail properties, and development projects. His strategic approach and market insights have helped numerous investors build successful real estate portfolios.',
    rating: 4.8,
    languages: ['English', 'Mandarin'],
    certifications: ['CCIM', 'SIOR', 'CRE']
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    title: 'Residential Specialist',
    experience: '8 years',
    phone: '(555) 345-6789',
    email: 'emily@estatepro.com',
    avatar: '/images/agents/emily.jpg',
    propertiesSold: 195,
    specialty: ['Residential', 'First-time Buyers', 'Family Homes'],
    bio: 'Emily specializes in helping first-time buyers and families find their perfect homes. Her patient approach and thorough market knowledge make the home buying process smooth and stress-free for her clients.',
    rating: 4.9,
    languages: ['English', 'Spanish'],
    certifications: ['ABR', 'e-PRO', 'First-Time Home Buyer Specialist']
  },
  {
    id: '4',
    name: 'David Wilson',
    title: 'Legal & Compliance Director',
    experience: '18 years',
    phone: '(555) 456-7890',
    email: 'david@estatepro.com',
    avatar: '/images/agents/david.jpg',
    propertiesSold: 0,
    specialty: ['Legal', 'Compliance', 'Contracts'],
    bio: 'David ensures all transactions are legally sound and protects our clients interests throughout the buying/selling process. His expertise in real estate law provides peace of mind for all parties involved.',
    rating: 4.7,
    languages: ['English'],
    certifications: ['JD', 'Real Estate Attorney']
  },
  {
    id: '5',
    name: 'Jessica Lee',
    title: 'Investment Advisor',
    experience: '10 years',
    phone: '(555) 567-8901',
    email: 'jessica@estatepro.com',
    avatar: '/images/agents/jessica.jpg',
    propertiesSold: 320,
    specialty: ['Investment Properties', 'Rental Properties', 'Portfolio Management'],
    bio: 'Jessica helps investors build profitable real estate portfolios with her expertise in market analysis and investment strategy. Her data-driven approach has generated exceptional returns for her clients.',
    rating: 4.9,
    languages: ['English', 'Korean'],
    certifications: ['CIPS', 'REIA', 'Investment Property Specialist']
  },
  {
    id: '6',
    name: 'Robert Martinez',
    title: 'Luxury Property Expert',
    experience: '14 years',
    phone: '(555) 678-9012',
    email: 'robert@estatepro.com',
    avatar: '/images/agents/robert.jpg',
    propertiesSold: 275,
    specialty: ['Luxury Homes', 'Penthouses', 'Estates'],
    bio: 'Robert specializes in high-end luxury properties, working with discerning clients to find exceptional homes and investments. His attention to detail and extensive network provide exclusive access to premium properties.',
    rating: 4.8,
    languages: ['English', 'French'],
    certifications: ['Luxury Home Specialist', 'Million Dollar Club']
  }
];

// Helper functions
export function getPropertyById(id: string): Property | undefined {
  return mockProperties.find(property => property.id === id);
}

export function getAllProperties(): Property[] {
  return mockProperties;
}

export function getAllAgents(): Agent[] {
  return mockAgents;
}

export function getAgentById(id: string): Agent | undefined {
  return mockAgents.find(agent => agent.id === id);
}

export function getFeaturedProperties(limit: number = 6): Property[] {
  return mockProperties.slice(0, limit);
}

export function getPropertiesByType(type: 'sale' | 'rent'): Property[] {
  return mockProperties.filter(property => property.type === type);
}

export function getPropertiesByLocation(location: string): Property[] {
  return mockProperties.filter(property => 
    property.location.toLowerCase().includes(location.toLowerCase())
  );
}

export function getTopAgents(limit: number = 4): Agent[] {
  return mockAgents
    .filter(agent => agent.propertiesSold > 0)
    .sort((a, b) => b.propertiesSold - a.propertiesSold)
    .slice(0, limit);
}

// Search function for properties
export function searchProperties(filters: {
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  location?: string;
  propertyType?: string;
  search?: string;
}): Property[] {
  let results = [...mockProperties];

  if (filters.type && filters.type !== 'all') {
    results = results.filter(p => p.type === filters.type);
  }

  if (filters.minPrice) {
    results = results.filter(p => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice) {
    results = results.filter(p => p.price <= filters.maxPrice!);
  }

  if (filters.bedrooms) {
    results = results.filter(p => p.bedrooms >= filters.bedrooms!);
  }

  if (filters.location && filters.location !== 'All Locations') {
    results = results.filter(p => 
      p.location.toLowerCase().includes(filters.location!.toLowerCase())
    );
  }

  if (filters.propertyType && filters.propertyType !== 'all') {
    results = results.filter(p => 
      p.propertyType?.toLowerCase() === filters.propertyType!.toLowerCase()
    );
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    results = results.filter(p =>
      p.title.toLowerCase().includes(searchLower) ||
      p.location.toLowerCase().includes(searchLower) ||
      p.propertyType?.toLowerCase().includes(searchLower) ||
      p.address?.toLowerCase().includes(searchLower)
    );
  }

  return results;
}

// Generate exactly 3 random featured properties (mix of sale and rent)
export function getMixedFeaturedProperties(): Property[] {
  // Get 3 random properties from the mock data
  const shuffled = [...mockProperties].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
}