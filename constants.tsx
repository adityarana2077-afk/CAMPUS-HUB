
import { University, Course, Assignment, MarketplaceItem, Email, MessMenu, CampusAlert, CampusEvent, LostItem, TravelGroup, Shop, Place, SemesterResult, BusRoute, LaundryStatus, Book } from './types';

export const UNIVERSITIES: University[] = [
  { id: '1', name: 'Stanford University', location: 'California, USA', domain: 'stanford.edu', logo: 'https://picsum.photos/seed/stanford/100/100' },
  { id: '2', name: 'MIT', location: 'Massachusetts, USA', domain: 'mit.edu', logo: 'https://picsum.photos/seed/mit/100/100' },
  { id: '13', name: 'Chandigarh University', location: 'Punjab, India', domain: 'cuchd.in', logo: 'https://picsum.photos/seed/chandigarh/100/100' },
  { id: '14', name: 'Chitkara University', location: 'Punjab, India', domain: 'chitkara.edu.in', logo: 'https://picsum.photos/seed/chitkara/100/100' },
];

export const MOCK_BUSES: BusRoute[] = [
  { id: 'b1', route: 'Hostel ↔ Academic Block', nextDeparture: '10:15 AM', status: 'On Time' },
  { id: 'b2', route: 'North Campus ↔ City Mall', nextDeparture: '10:45 AM', status: 'On Time' },
  { id: 'b3', route: 'Main Gate ↔ Railway St.', nextDeparture: '11:00 AM', status: 'Delayed' },
];

export const MOCK_LAUNDRY: LaundryStatus[] = [
  { wing: 'A-Block (Boys)', available: 4, total: 10, hours: '08:00 - 22:00' },
  { wing: 'G-Block (Girls)', available: 2, total: 8, hours: '08:00 - 20:00' },
];

export const MOCK_PRINT_SHOPS: Shop[] = [
  { id: 'p1', name: 'Xerox Pro', type: 'Stationery', location: 'Library B1', hours: '09:00 - 18:00', rating: 4.5, isOpen: true },
  { id: 'p2', name: 'QuickPrint Hub', type: 'Stationery', location: 'Student Plaza', hours: '08:30 - 20:00', rating: 4.8, isOpen: true },
];

export const MOCK_BOOKS: Book[] = [
  { id: 'bk1', title: 'RD Sharma Class 12', author: 'R.D. Sharma', category: 'Textbook', available: true },
  { id: 'bk2', title: 'Naruto Vol. 1', author: 'Masashi Kishimoto', category: 'Manga', available: false },
  { id: 'bk3', title: 'Batman: Year One', author: 'Frank Miller', category: 'Comic', available: true },
  { id: 'bk4', title: 'One Piece Vol. 100', author: 'Eiichiro Oda', category: 'Manga', available: true },
];

export const MOCK_PLACES: Place[] = [
  { 
    id: 'p1', 
    name: 'Old Library Hall', 
    vibe: 'Studious', 
    crowdLevel: 85, 
    description: 'Ancient oak tables and silent corridors. Best for deep focus.', 
    reviews: ['"The silence is deafening, perfect for finals."', '"Wifi is a bit spotty near the windows."'],
    location: { lat: 30.767, lng: 76.787 }
  },
  { 
    id: 'p2', 
    name: 'Student Plaza Deck', 
    vibe: 'Lively', 
    crowdLevel: 40, 
    description: 'Outdoor seating with high-speed 5G. Great for collaborative work.', 
    reviews: ['"Great sun during the afternoon."', '"Coffee shop is just a minute away."'],
    location: { lat: 30.769, lng: 76.785 }
  },
];

export const MOCK_MARKETPLACE: MarketplaceItem[] = [
  { id: 'm1', title: 'MacBook Pro M2 14"', price: 1200, category: 'Electronics', image: 'https://picsum.photos/seed/mac/200/200', seller: 'John Doe', suggestedPrice: 1150 },
  { id: 'm2', title: 'Linear Algebra Textbook', price: 40, category: 'Textbooks', image: 'https://picsum.photos/seed/math/200/200', seller: 'Jane Smith', suggestedPrice: 35 },
];

export const MOCK_LOST_ITEMS: LostItem[] = [
  { id: 'l1', name: 'Car Keys (BMW)', foundAt: 'Main Gate', date: '2023-10-21', image: 'https://picsum.photos/seed/keys/200/200', status: 'Found', aiLabels: ['Metal', 'Key', 'Electronic'] },
];

export const MOCK_TRAVEL_POOLS: TravelGroup[] = [
  { id: 't1', origin: 'Campus South', destination: 'Railway Station', time: '5:30 PM', seats: 4, members: 2, safetyVerified: true, costSplit: '₹120/person' },
];

export const MOCK_SHOPS: Shop[] = [
  { id: 's1', name: 'The Caffeine Hub', type: 'Food', location: 'Academic Block B', hours: '08:00 - 22:00', rating: 4.8, isOpen: true },
  { id: 's2', name: 'Unicopy & Prints', type: 'Stationery', location: 'Library Basement', hours: '09:00 - 18:00', rating: 4.2, isOpen: true },
];

export const MOCK_COURSES: Course[] = [
  { id: 'c1', code: 'CS101', name: 'Intro to Computer Science', grade: 'A', credits: 4, instructor: 'Dr. Smith', schedule: 'Mon/Wed 10:00 AM', location: 'Gates Hall 101', progress: 85, attendance: '92%' },
  { id: 'c2', code: 'MATH201', name: 'Linear Algebra', grade: 'B+', credits: 3, instructor: 'Prof. Gauss', schedule: 'Tue/Thu 2:00 PM', location: 'Sloan 204', progress: 70, attendance: '88%' },
  { id: 'c3', code: 'PHYS102', name: 'General Physics II', grade: 'A-', credits: 4, instructor: 'Dr. Newton', schedule: 'Fri 9:00 AM', location: 'Lyman Lab', progress: 92, attendance: '95%' },
  { id: 'c4', code: 'ENG250', name: 'Technical Writing', grade: 'A', credits: 2, instructor: 'Ms. Austen', schedule: 'Wed 4:00 PM', location: 'Memorial Hall', progress: 60, attendance: '80%' },
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: 'a1', courseId: 'c1', title: 'Binary Trees Project', dueDate: '2023-10-25', status: 'Pending' },
  { id: 'a2', courseId: 'c2', title: 'Matrix Transformation Quiz', dueDate: '2023-10-22', status: 'Submitted' },
  { id: 'a3', courseId: 'c3', title: 'Optics Lab Report', dueDate: '2023-10-28', status: 'Pending' },
  { id: 'a4', courseId: 'c4', title: 'Resume Draft', dueDate: '2023-10-20', status: 'Graded', score: 95 },
];

export const MOCK_RESULTS: SemesterResult[] = [
  { 
    semester: 1, 
    sgpa: 3.9, 
    credits: 18, 
    grades: [
      { subject: 'Calculus I', grade: 'A' },
      { subject: 'Physics I', grade: 'A-' },
      { subject: 'Intro to Programming', grade: 'A' }
    ] 
  },
  { 
    semester: 2, 
    sgpa: 3.8, 
    credits: 16, 
    grades: [
      { subject: 'Calculus II', grade: 'B+' },
      { subject: 'Data Structures', grade: 'A' },
      { subject: 'Digital Logic', grade: 'A-' }
    ] 
  }
];

export const MOCK_EMAILS: Email[] = [
  { id: 'e1', from: 'Registrar Office', subject: 'Course Enrollment Window Opening', content: 'Dear student, the enrollment window for Winter Quarter opens on November 1st at 8:00 AM. Please ensure your hold is cleared.', date: '2023-10-20T10:30:00Z', read: false, priority: 'High' },
];

export const MOCK_MESS_MENU: MessMenu = {
  breakfast: [
    { id: 'b1', name: 'Classic Oatmeal', description: 'With berries and honey', type: 'Vegan', calories: 250, protein: '6g', rating: 4.2 },
  ],
  lunch: [
    { id: 'l1', name: 'Paneer Makhani', description: 'Creamy tomato gravy with cottage cheese', type: 'Veg', calories: 450, protein: '15g', rating: 4.8 },
  ],
  dinner: [
    { id: 'd1', name: 'Lentil Soup', description: 'Yellow dal with cumin tadka', type: 'Vegan', calories: 200, protein: '12g', rating: 4.3 },
  ]
};

export const MOCK_ALERTS: CampusAlert[] = [
  { id: 'al1', title: 'Main Library closed for maintenance until 2 PM', severity: 'Warning', timestamp: '2023-10-21T08:00:00Z' },
];

export const MOCK_EVENTS: CampusEvent[] = [
  { id: 'ev1', title: 'AI Ethics Symposium', date: 'Oct 25', time: '4:00 PM', location: 'Hall A', organizer: 'Dept of Philosophy' },
];
