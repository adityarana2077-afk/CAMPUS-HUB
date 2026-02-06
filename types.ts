
export interface University {
  id: string;
  name: string;
  location: string;
  domain: string;
  logo: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  university: University;
  gpa: number;
  major: string;
  avatar: string;
}

export interface Email {
  id: string;
  from: string;
  subject: string;
  content: string;
  date: string;
  read: boolean;
  priority?: 'High' | 'Medium' | 'Low';
  aiSummary?: string;
  actionItems?: string[];
}

export interface Course {
  id: string;
  code: string;
  name: string;
  grade: string;
  credits: number;
  instructor: string;
  schedule: string;
  location: string;
  progress: number;
  attendance?: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Graded';
  score?: number;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: number;
  category: 'Textbooks' | 'Furniture' | 'Electronics' | 'Other';
  image: string;
  seller: string;
  suggestedPrice?: number;
}

export interface LostItem {
  id: string;
  name: string;
  foundAt: string;
  date: string;
  image: string;
  status: 'Lost' | 'Found';
  aiLabels: string[];
}

export interface TravelGroup {
  id: string;
  destination: string;
  origin: string;
  time: string;
  seats: number;
  members: number;
  safetyVerified: boolean;
  costSplit: string;
  liveLocation?: { lat: number; lng: number };
}

export interface Shop {
  id: string;
  name: string;
  type: 'Food' | 'Stationery' | 'Services' | 'Convenience';
  location: string;
  hours: string;
  rating: number;
  isOpen: boolean;
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  type: 'Veg' | 'Non-Veg' | 'Vegan';
  calories: number;
  protein: string;
  rating: number;
}

export interface MessMenu {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
}

export interface CampusAlert {
  id: string;
  title: string;
  severity: 'Critical' | 'Warning' | 'Info';
  timestamp: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
}

export interface Place {
  id: string;
  name: string;
  vibe: 'Quiet' | 'Lively' | 'Studious' | 'Cozy';
  crowdLevel: number; // 0-100
  description: string;
  reviews: string[];
  location: { lat: number; lng: number };
}

export interface SemesterResult {
  semester: number;
  sgpa: number;
  credits: number;
  grades: { subject: string; grade: string }[];
}

export interface BusRoute {
  id: string;
  route: string;
  nextDeparture: string;
  status: 'On Time' | 'Delayed';
}

export interface LaundryStatus {
  wing: string;
  available: number;
  total: number;
  hours: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'Textbook' | 'Manga' | 'Comic' | 'Novel';
  available: boolean;
}

export type AppSection = 'Dashboard' | 'Pulse' | 'AI-Mail' | 'Exchange' | 'Cockpit' | 'Mess' | 'Explorer';
