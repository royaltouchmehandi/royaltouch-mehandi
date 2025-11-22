
import { Service, GalleryItem, Testimonial, PricingItem } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'bridal',
    title: 'Bridal Mehndi',
    description: 'Intricate and heavy designs for the bride’s special day, covering full hands and feet with traditional motifs telling a story.',
    iconName: 'HeartHandshake',
    imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/0a1c38ec-0107-4502-03c1-4bf232551100/public'
  },
  {
    id: 'engagement',
    title: 'Engagement Mehndi',
    description: 'Elegant semi-heavy designs perfect for engagement ceremonies, balancing tradition with modern aesthetics.',
    iconName: 'Gem',
    imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/ca1987f2-8158-4da0-8253-d3ad44c4c900/publicContain'
  },
  {
    id: 'arabic',
    title: 'Arabic Mehndi',
    description: 'Flowing floral patterns with bold outlines and shading, leaving some open space for a contemporary look.',
    iconName: 'Flower2',
    imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/70183dd3-3f97-486e-9747-16853b08a700/public'
  },
  {
    id: 'traditional',
    title: 'Indian Traditional',
    description: 'Classic Indian patterns featuring paisleys, peacocks, and meshwork (jaali) for a timeless cultural appeal.',
    iconName: 'Brush',
    imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/0d95747a-96e8-4d3b-f082-8b40655ca600/publicContain'
  },
  {
    id: 'festivals',
    title: 'Festival Custom',
    description: 'Special designs for Karva Chauth, Diwali, Eid, and Teej. Quick yet beautiful patterns for groups.',
    iconName: 'Sparkles',
    imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/05ab76eb-cb1e-4de2-c0bd-f4b5ba89bd00/public'
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: '1', category: 'Bridal', title: 'Detailed Bridal Hands', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/a7acc899-bfa7-413b-6a92-b0d8230f0e00/publicContain' },
  { id: '2', category: 'Modern', title: 'Chic Design', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/70183dd3-3f97-486e-9747-16853b08a700/public' },
  { id: '3', category: 'Traditional', title: 'Black Background Art', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/0d95747a-96e8-4d3b-f082-8b40655ca600/publicContain' },
  { id: '4', category: 'Bridal', title: 'Full Bridal Package', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/0a1c38ec-0107-4502-03c1-4bf232551100/public' },
  { id: '5', category: 'Arabic', title: 'Floral Elegance', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/ca1987f2-8158-4da0-8253-d3ad44c4c900/publicContain' },
  { id: '6', category: 'Traditional', title: 'Festival Pattern', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/05ab76eb-cb1e-4de2-c0bd-f4b5ba89bd00/public' },
  { id: '7', category: 'Modern', title: 'Contemporary Style', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/722aaeb7-b86b-486e-b04e-9f7c83aeff00/publicContain' },
  { id: '8', category: 'Bridal', title: 'Intricate Feet & Hands', imageUrl: 'https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/848a1139-a7fb-4bac-af9a-ab50fe456800/public' },
];

export const PRICING_PACKAGES: PricingItem[] = [
  {
    title: 'Simple Elegance',
    price: '$50',
    features: ['One Hand (Front & Back)', 'Arabic / Modern Style', 'Up to Wrist', '30 Mins Duration'],
  },
  {
    title: 'Bridal Deluxe',
    price: '$350',
    features: ['Full Arms (Elbow length)', 'Full Feet (Ankle length)', 'Intricate Traditional Design', 'Custom Love Story Elements', 'Includes Trial'],
    isFeatured: true,
  },
  {
    title: 'Engagement / Party',
    price: '$120',
    features: ['Both Hands (Mid-forearm)', 'Semi-heavy Design', 'Mixture of Arabic & Indian', 'Perfect for Bridesmaids'],
  },
  {
    title: 'Festival Special',
    price: '$25 / hand',
    features: ['Palms Only', 'Quick & Neat Designs', 'Group Discounts Available', 'Karva Chauth / Eid Special'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya Sharma',
    role: 'Bride',
    content: "My bridal mehndi was darker and more beautiful than I ever imagined. The detailing was exquisite! Highly recommended.",
    rating: 5,
  },
  {
    id: 't2',
    name: 'Anjali Verma',
    role: 'Engagement Client',
    content: "RoyalTouch has such a steady hand. The design was neat, and she was so patient with my requests. Loved the stain!",
    rating: 5,
  },
  {
    id: 't3',
    name: 'Sarah Khan',
    role: 'Eid Celebration',
    content: "Booked for our family Eid gathering. She was fast yet the designs didn't look rushed. Very professional artist.",
    rating: 5,
  },
  {
    id: 't4',
    name: 'Jessica D.',
    role: 'Modern Design Fan',
    content: "I wanted something non-traditional and chic. She nailed the geometric patterns perfectly.",
    rating: 4,
  },
];
