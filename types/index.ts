// types/index.ts
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: 'sale' | 'rent';
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  location: string;
  address: string;
  features: string[];
  images: string[];
  agent: {
    name: string;
    phone: string;
    email: string;
    avatar: string;
  };
  createdAt: string;
  yearBuilt?: number;
  propertyType?: string;
  lotSize?: number; // Added
  status?: string; // Added
  amenities?: string[]; // Added for property detail page
  nearby?: string[]; // Added for property detail page
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  experience: string;
  phone: string;
  email: string;
  avatar: string;
  propertiesSold: number;
  specialty: string[];
  bio: string;
  rating: number;
  languages?: string[]; // Changed from string to string[]
  certifications?: string[]; // Added for mock data
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyId?: string;
  propertyTitle?: string; // Added
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
  property: string;
}