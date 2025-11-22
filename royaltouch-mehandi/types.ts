
export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string;
  category: 'Bridal' | 'Arabic' | 'Traditional' | 'Modern';
  imageUrl: string;
  title: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g., "Bride", "Mother of Bride"
  content: string;
  rating: number;
}

export interface PricingItem {
  title: string;
  price: string;
  features: string[];
  isFeatured?: boolean;
}
