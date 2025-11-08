
export type Page = 'Home' | 'Tours' | 'Events' | 'Gallery' | 'Contact';

export interface ItineraryDay {
  day: number;
  description: string;
}

export interface Tour {
  id: number;
  title: string;
  description: string;
  duration: string;
  imageUrls: string[];
  itinerary: ItineraryDay[];
  rating: number;
  difficulty: 'Moderate' | 'Difficult' | 'Strenuous';
}

export interface Event {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  content: string;
}