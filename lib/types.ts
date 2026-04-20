export interface Track {
  id: string;
  title: string;
  artist: string;
  coverArt: string;          // Unsplash URL or /public path
  previewUrl: string;     // Audio preview URL (30–60 seconds)
  fullUrl?: string;       // Full track URL (post-purchase only)
  duration: number;       // Seconds
  genre: string[];        // Array — can be multi-genre
  bpm: number;
  key: string;            // e.g. "Am", "C#m"
  priceBasic: number;
  pricePremium: number;
  priceExclusive: number;
  featured?: boolean;     // Shows in FeaturedTracks section
}

export interface CartItem {
  id: string;             // `${trackId}-${licenseType}-${timestamp}` — unique per add
  trackId: string;
  title: string;
  artist: string;
  cover: string;
  licenseType: 'basic' | 'premium' | 'exclusive';
  price: number;
}

export interface Event {
  id: string;
  venue: string;
  city: string;
  country: string;
  date: string;           // ISO 8601
  time: string;           // "22:00"
  status: 'on-sale' | 'sold-out' | 'coming-soon';
  imageUrl: string;
  ticketUrl?: string;
  detailsUrl?: string;
}

export type InquiryType =
  | 'booking'
  | 'licensing'
  | 'collaboration'
  | 'press'
  | 'general'
  | 'other';

export interface ContactFormData {
  fullName: string;
  email: string;
  inquiryType: InquiryType;
  message: string;        // min 20 chars
}
