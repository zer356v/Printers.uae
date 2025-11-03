export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  badge?: string;
  gradient: string;
  textColor: string;
}

export const banners: Banner[] = [
  {
    id: '1',
    title: 'Professional Label Printers',
    subtitle: 'Up to 40% OFF on Zebra & Brother Printers',
    ctaText: 'Shop Now',
    ctaLink: '/products?category=label',
    badge: 'Limited Time Offer',
    gradient: 'linear-gradient(135deg, hsl(217 91% 60%) 0%, hsl(217 91% 45%) 100%)',
    textColor: 'white',
  },
  {
    id: '2',
    title: 'Industrial Barcode Solutions',
    subtitle: 'Heavy-duty printers for warehouse operations',
    ctaText: 'Explore',
    ctaLink: '/products?category=barcode',
    badge: 'Best Sellers',
    gradient: 'linear-gradient(135deg, hsl(28 100% 55%) 0%, hsl(28 100% 45%) 100%)',
    textColor: 'white',
  },
  {
    id: '3',
    title: 'High-Speed Thermal Printers',
    subtitle: 'Fast, reliable printing for your business needs',
    ctaText: 'View Collection',
    ctaLink: '/products?category=thermal',
    badge: 'New Arrivals',
    gradient: 'linear-gradient(135deg, hsl(142 71% 45%) 0%, hsl(142 71% 35%) 100%)',
    textColor: 'white',
  },
];

export interface PromoStrip {
  id: string;
  text: string;
  icon?: string;
}

export const promoStrips: PromoStrip[] = [
  { id: '1', text: 'Free Shipping on Orders Above ₹5,000', icon: '🚚' },
  { id: '2', text: '24/7 Customer Support Available', icon: '💬' },
  { id: '3', text: '1 Year Warranty on All Printers', icon: '✓' },
];
