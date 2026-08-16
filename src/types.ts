export type AppView = 
  | 'solution' 
  | 'operations' 
  | 'login' 
  | 'partners' 
  | 'community' 
  | 'analytics';

export type UserRole = 'mess' | 'student' | 'restaurant' | 'ngo';

export interface ScanItem {
  id: string;
  title: string;
  timeAgo: string;
  source: string;
  badgeText: string;
  badgeType?: 'warning' | 'nominal' | 'info';
  imageUrl?: string;
  timestamp: number;
}

export interface NGOItem {
  id: string;
  name: string;
  distance: string;
  verified: boolean;
  mealsRescued: string;
  capacity: 'High' | 'Medium' | 'Low';
  address?: string;
  description?: string;
  lat?: number;
  lng?: number;
}

export interface RescueListing {
  id: string;
  title: string;
  description: string;
  quantity: string;
  pickupBy: string;
  address: string;
  imageUrl?: string;
  listedBy: string;
  timeAgo: string;
  claimedBy?: string;
}

export interface LiveFeedItem {
  id: string;
  message: string;
  timeAgo: string;
  highlightText?: string;
}

export interface ToastAlert {
  id: string;
  title: string;
  message: string;
}
