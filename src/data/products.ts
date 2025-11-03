export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  connectivity: string[];
  dpi: string;
  printWidth: string;
  description: string;
  specifications: Record<string, string>;
  features: string[];
  datasheetUrl?: string;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  discount?: number;
}

export const categories = [
  { id: 'label', name: 'Label Printers', count: 45 },
  { id: 'thermal', name: 'Thermal Printers', count: 32 },
  { id: 'barcode', name: 'Barcode Printers', count: 28 },
  { id: 'accessories', name: 'Accessories', count: 67 },
];

export const brands = [
  'Zebra', 'DYMO', 'Brother', 'Epson', 'TSC', 'Honeywell', 'Godex', 'Citizen'
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Zebra ZD620 Direct Thermal Desktop Printer',
    brand: 'Zebra',
    category: 'label',
    price: 52999,
    originalPrice: 64999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    rating: 4.5,
    reviews: 342,
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    discount: 18,
    connectivity: ['USB', 'Ethernet', 'WiFi'],
    dpi: '300 DPI',
    printWidth: '4 inch',
    description: 'High-performance desktop label printer with advanced connectivity options',
    specifications: {
      'Print Method': 'Direct Thermal',
      'Max Print Width': '4 inches (104 mm)',
      'Max Print Speed': '8 ips (203 mm/s)',
      'Resolution': '300 dpi',
      'Memory': '256 MB RAM / 512 MB Flash',
      'Connectivity': 'USB, Ethernet, WiFi, Bluetooth',
      'Media Type': 'Roll-fed, fanfold, die-cut, continuous',
      'Operating Temperature': '40°F to 105°F (4°C to 41°C)',
    },
    features: [
      'Link-OS enabled for easy integration',
      'Optional RFID encoding',
      'Advanced security features',
      'Easy ribbon loading',
      'Color display for easy operation'
    ],
    datasheetUrl: '#'
  },
  {
    id: '2',
    name: 'DYMO LabelWriter 550 Turbo',
    brand: 'DYMO',
    category: 'label',
    price: 28999,
    originalPrice: 35999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg', '/placeholder.svg'],
    rating: 4.3,
    reviews: 567,
    inStock: true,
    isTrending: true,
    discount: 19,
    connectivity: ['USB'],
    dpi: '300 DPI',
    printWidth: '2.3 inch',
    description: 'Fast, efficient label printer perfect for office and mailing needs',
    specifications: {
      'Print Method': 'Direct Thermal',
      'Max Print Width': '2.3 inches (60 mm)',
      'Print Speed': '71 labels per minute',
      'Resolution': '300 dpi',
      'Connectivity': 'USB',
      'Compatible OS': 'Windows, macOS',
    },
    features: [
      'Prints up to 71 labels per minute',
      'Automatic label recognition',
      'Energy efficient',
      'Compact design',
      'Easy-to-use software'
    ]
  },
  {
    id: '3',
    name: 'Brother QL-1110NWB Wide Format Label Printer',
    brand: 'Brother',
    category: 'label',
    price: 45999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    rating: 4.6,
    reviews: 289,
    inStock: true,
    isBestSeller: true,
    isNew: true,
    connectivity: ['USB', 'WiFi', 'Bluetooth', 'Ethernet'],
    dpi: '300 DPI',
    printWidth: '4 inch',
    description: 'Professional wide format label printer with wireless connectivity',
    specifications: {
      'Print Method': 'Direct Thermal',
      'Max Print Width': '4 inches (102 mm)',
      'Print Speed': '110 labels per minute (4" x 6")',
      'Resolution': '300 dpi',
      'Connectivity': 'USB, WiFi, Bluetooth, Ethernet',
      'Auto Cutter': 'Yes',
    },
    features: [
      'Fast print speeds up to 110 labels/min',
      'Multiple connectivity options',
      'Built-in automatic cutter',
      'Compatible with multiple label sizes',
      'AirPrint support'
    ]
  },
  {
    id: '4',
    name: 'TSC TTP-225 Desktop Label Printer',
    brand: 'TSC',
    category: 'thermal',
    price: 18999,
    originalPrice: 24999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg'],
    rating: 4.2,
    reviews: 178,
    inStock: true,
    connectivity: ['USB', 'Serial'],
    dpi: '203 DPI',
    printWidth: '2.2 inch',
    description: 'Compact and affordable thermal label printer for small businesses',
    specifications: {
      'Print Method': 'Thermal Transfer / Direct Thermal',
      'Max Print Width': '2.2 inches (56 mm)',
      'Print Speed': '5 ips (127 mm/s)',
      'Resolution': '203 dpi',
      'Memory': '4 MB Flash / 8 MB SDRAM',
    },
    features: [
      'Dual mode: thermal transfer and direct thermal',
      'User-friendly design',
      'Easy media loading',
      'Compact footprint',
      'Affordable pricing'
    ]
  },
  {
    id: '5',
    name: 'Epson ColorWorks C6500 Color Label Printer',
    brand: 'Epson',
    category: 'label',
    price: 189999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg', '/placeholder.svg'],
    rating: 4.8,
    reviews: 124,
    inStock: true,
    isBestSeller: true,
    isNew: true,
    connectivity: ['USB', 'Ethernet'],
    dpi: '1200 DPI',
    printWidth: '8.5 inch',
    description: 'Industrial color label printer with exceptional print quality',
    specifications: {
      'Print Method': 'Inkjet',
      'Max Print Width': '8.5 inches (216 mm)',
      'Print Speed': '11.7 ips (297 mm/s)',
      'Resolution': '1200 x 1200 dpi',
      'Ink Type': 'PrecisionCore pigment ink',
    },
    features: [
      'Full-color printing capability',
      'Industrial-grade durability',
      'Water and smudge-resistant prints',
      'Auto cutter included',
      'BS5609 certified for GHS compliance'
    ]
  },
  {
    id: '6',
    name: 'Honeywell PC42t Desktop Printer',
    brand: 'Honeywell',
    category: 'barcode',
    price: 21999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg'],
    rating: 4.4,
    reviews: 201,
    inStock: false,
    connectivity: ['USB', 'Serial'],
    dpi: '203 DPI',
    printWidth: '4 inch',
    description: 'Reliable barcode printer for retail and healthcare applications',
    specifications: {
      'Print Method': 'Thermal Transfer / Direct Thermal',
      'Max Print Width': '4 inches (104 mm)',
      'Print Speed': '4 ips (102 mm/s)',
      'Resolution': '203 dpi',
    },
    features: [
      'Easy setup and operation',
      'Compact design',
      'Multiple interface options',
      'Reliable performance',
      'Healthcare-compliant'
    ]
  },
  {
    id: '7',
    name: 'Godex G500 Industrial Barcode Printer',
    brand: 'Godex',
    category: 'barcode',
    price: 32999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg', '/placeholder.svg'],
    rating: 4.1,
    reviews: 89,
    inStock: true,
    connectivity: ['USB', 'Serial', 'Ethernet'],
    dpi: '203 DPI',
    printWidth: '4 inch',
    description: 'Heavy-duty industrial barcode printer for warehouse operations',
    specifications: {
      'Print Method': 'Thermal Transfer / Direct Thermal',
      'Max Print Width': '4.25 inches (108 mm)',
      'Print Speed': '7 ips (178 mm/s)',
      'Resolution': '203 dpi / 300 dpi',
    },
    features: [
      'Industrial-grade construction',
      'High-speed printing',
      'Large ribbon capacity',
      'Multiple connectivity options',
      'Easy maintenance'
    ]
  },
  {
    id: '8',
    name: 'Citizen CL-S521 Direct Thermal Printer',
    brand: 'Citizen',
    category: 'thermal',
    price: 24999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg'],
    rating: 4.3,
    reviews: 156,
    inStock: true,
    connectivity: ['USB', 'Serial'],
    dpi: '203 DPI',
    printWidth: '2 inch',
    description: 'Compact direct thermal printer for receipt and label printing',
    specifications: {
      'Print Method': 'Direct Thermal',
      'Max Print Width': '2 inches (54 mm)',
      'Print Speed': '6 ips (152 mm/s)',
      'Resolution': '203 dpi',
    },
    features: [
      'Compact and lightweight',
      'Easy paper loading',
      'Low power consumption',
      'Long-life print head',
      'Versatile media handling'
    ]
  },
  {
    id: '9',
    name: 'Thermal Label Roll - 4x6 inch (500 labels)',
    brand: 'Generic',
    category: 'accessories',
    price: 899,
    image: '/placeholder.svg',
    images: ['/placeholder.svg'],
    rating: 4.0,
    reviews: 523,
    inStock: true,
    connectivity: [],
    dpi: 'N/A',
    printWidth: '4 inch',
    description: 'High-quality thermal label rolls for shipping and logistics',
    specifications: {
      'Label Size': '4 x 6 inches (100 x 150 mm)',
      'Labels per Roll': '500',
      'Core Size': '1 inch',
      'Material': 'Direct Thermal Paper',
    },
    features: [
      'Compatible with most thermal printers',
      'Smudge-resistant coating',
      'Strong adhesive',
      'Perforated for easy separation',
      'Eco-friendly material'
    ]
  },
  {
    id: '10',
    name: 'Zebra 5319 Wax Ribbon - 110mm x 450m',
    brand: 'Zebra',
    category: 'accessories',
    price: 1299,
    image: '/placeholder.svg',
    images: ['/placeholder.svg'],
    rating: 4.5,
    reviews: 312,
    inStock: true,
    connectivity: [],
    dpi: 'N/A',
    printWidth: '4.3 inch',
    description: 'Premium wax ribbon for crisp, clear printing on paper labels',
    specifications: {
      'Ribbon Type': 'Wax',
      'Width': '110 mm (4.33 inches)',
      'Length': '450 meters',
      'Core Size': '1 inch',
    },
    features: [
      'Excellent print quality',
      'Compatible with Zebra printers',
      'General-purpose applications',
      'Cost-effective',
      'Long ribbon length'
    ]
  },
  {
    id: '11',
    name: 'TSC TE200 Thermal Transfer Printer',
    brand: 'TSC',
    category: 'thermal',
    price: 26999,
    image: '/placeholder.svg',
    images: ['/placeholder.svg', '/placeholder.svg'],
    rating: 4.4,
    reviews: 145,
    inStock: true,
    connectivity: ['USB', 'Serial', 'Ethernet'],
    dpi: '203 DPI',
    printWidth: '4 inch',
    description: 'Versatile thermal transfer printer for industrial applications',
    specifications: {
      'Print Method': 'Thermal Transfer / Direct Thermal',
      'Max Print Width': '4.25 inches (108 mm)',
      'Print Speed': '6 ips (152 mm/s)',
      'Resolution': '203 dpi',
    },
    features: [
      'User-friendly design',
      'Multiple interface options',
      'Large media capacity',
      'Energy efficient',
      'Durable construction'
    ]
  },
  {
    id: '12',
    name: 'Brother TZe Label Tape - 12mm (Black on White)',
    brand: 'Brother',
    category: 'accessories',
    price: 699,
    image: '/placeholder.svg',
    images: ['/placeholder.svg'],
    rating: 4.6,
    reviews: 789,
    inStock: true,
    connectivity: [],
    dpi: 'N/A',
    printWidth: '0.5 inch',
    description: 'Laminated label tape for P-touch label makers',
    specifications: {
      'Tape Width': '12 mm (0.47 inches)',
      'Tape Length': '8 meters',
      'Text Color': 'Black',
      'Background Color': 'White',
    },
    features: [
      'Laminated for durability',
      'Water and fade resistant',
      'Strong adhesive',
      'Compatible with Brother P-touch printers',
      'Indoor and outdoor use'
    ]
  }
];
