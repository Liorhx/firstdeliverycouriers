export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  eta: string;
  image: string;
  featured?: boolean;
  iconName: 'truck' | 'package' | 'zap' | 'file' | 'box' | 'headphones';
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  serviceUsed: string;
  comment: string;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: 'BookOnCall India',
    shortName: 'BookOnCall',
    domain: 'https://www.bookoncallindia.com',
    tagline: 'Express Doorstep Courier & Pan-India Parcel Delivery — All On One Call',
    description:
      'BookOnCall India — Fast phone & WhatsApp booking for Same-Day Doorstep Courier Pickup, Urgent Documents, Fragile Parcels, Business Cartons, and Pan-India Express Delivery.',
    established: '2019',
  },
  contact: {
    // Update phoneDisplay, phoneHref, and whatsappNumber with the client's exact number
    phoneDisplay: '8292798681',
    phoneHref: 'tel:8292798681',
    whatsappNumber: '918292798682', // Country code + number without '+' or spaces
    defaultWhatsappMessage:
      'Hello BookOnCall India! I want to book a Courier / Parcel Pickup.',
    email: 'bookoncallindia9@gmail.com',
    address: 'Shop No. 14, Ground Floor, Central Courier & Parcel Hub, Main Road',
    city: 'Local Same-Day Pickup & All-India Parcel Delivery',
    hours: 'Mon – Sun: 7:00 AM – 11:00 PM (Urgent Pickups Supported)',
  },
  stats: [
    { value: '25,000+', label: 'Parcels Delivered' },
    { value: '99.4%', label: 'On-Time Delivery' },
    { value: '30–60 Min', label: 'Doorstep Pickup' },
    { value: '4.9 / 5', label: 'Customer Rating' },
  ],
  courierSpotlight: {
    badge: 'Same-Day Doorstep Pickup • Instant Dispatch',
    title: 'Fast Courier & Parcel Pickup on a Single Call',
    subtitle: 'Documents, Personal Parcels, E-Commerce Boxes & Business Cartons — Local & Pan-India',
    description:
      'Need an urgent parcel or document picked up right from your doorstep? Just call or WhatsApp your pickup area, drop city or pin code, and approximate weight. Our rider reaches you fast, seals your parcel safely, and shares live tracking & delivery proof on WhatsApp.',
    image: '/images/courier-express.jpg',
    highlights: [
      '30–60 Minute Doorstep Pickup for Local & Urgent Shipments',
      'Pan-India Air Express & Economical Surface Cargo Options',
      'Safe Tamper-Proof Packing & Transparent Per-Kg Rates',
      'Live WhatsApp Dispatch Slip & Photo Proof on Delivery',
    ],
  },
  services: [
    {
      id: 'same-day-courier',
      title: 'Same-Day Local Courier',
      subtitle: '30–60 Min Doorstep Pickup & Fast Drop',
      description:
        'Instant point-to-point courier pickup and delivery within the city for urgent keys, samples, medicines, gifts, and office packets.',
      highlights: [
        'Rider arrives at your door in 30–60 mins',
        'Direct point-to-point safe handover',
        'Live WhatsApp photo proof on delivery',
      ],
      eta: '2–4 Hrs Local',
      image: '/images/courier-express.jpg',
      featured: true,
      iconName: 'zap',
    },
    {
      id: 'pan-india-parcel',
      title: 'Pan-India Express Parcels',
      subtitle: 'Air Priority & Surface Parcel Delivery',
      description:
        'Send personal parcels, household boxes, electronics, and gifts anywhere across 18,000+ Indian pin codes with reliable transit times.',
      highlights: [
        'Next-day Air Express to metro cities',
        'Budget-friendly Surface delivery across India',
        'Real-time tracking updates on WhatsApp',
      ],
      eta: '1–4 Days India',
      image: '/images/courier-warehouse.jpg',
      iconName: 'truck',
    },
    {
      id: 'document-dispatch',
      title: 'Urgent Document Courier',
      subtitle: 'Legal Papers, Contracts, Passports & Files',
      description:
        'Tamper-evident waterproof sleeves for signed agreements, audit files, university certificates, invoices, and confidential office mail.',
      highlights: [
        'Sealed tamper-proof document pouches',
        'OTP / recipient signature confirmation',
        'Priority desk handling for zero misrouting',
      ],
      eta: 'Priority Secure',
      image: '/images/courier-handover.jpg',
      iconName: 'file',
    },
    {
      id: 'safe-packing-cartons',
      title: 'Fragile Packing & Parcel Boxes',
      subtitle: 'Bubble Wrap, Corrugated Boxes & Sealing',
      description:
        'No box or tape at home? Our pickup team brings sturdy cartons, bubble wrap, and strapping to pack fragile items safely at your doorstep.',
      highlights: [
        'Doorstep box packing & moisture-safe taping',
        'Cushioned handling for fragile & gift items',
        'Clear shipping labels & weight verification',
      ],
      eta: 'Pack & Ship',
      image: '/images/courier-packing.jpg',
      iconName: 'package',
    },
    {
      id: 'business-bulk-cargo',
      title: 'Business & Bulk Cartons',
      subtitle: 'Daily Shop, Boutique & Commercial Dispatches',
      description:
        'Scheduled daily parcel pickups and discounted multi-box cargo rates for boutiques, wholesalers, pharmacies, offices, and online sellers.',
      highlights: [
        'Dedicated daily pickup time slots',
        'Special per-kg rates for heavy cartons',
        'Monthly consolidated GST billing support',
      ],
      eta: 'Commercial Desk',
      image: '/images/courier-warehouse.jpg',
      iconName: 'box',
    },
    {
      id: 'dedicated-courier-desk',
      title: '24×7 Courier Support Desk',
      subtitle: 'Direct Human Assistance — Zero Bots',
      description:
        'Speak directly with our dispatch coordinator anytime for instant rate quotes, urgent pickup requests, address updates, or shipment tracking.',
      highlights: [
        'Direct phone & WhatsApp coordination',
        'Upfront rate confirmation before pickup',
        'Trusted by families & regular businesses',
      ],
      eta: 'Always Responsive',
      image: '/images/support-desk-1.jpg',
      iconName: 'headphones',
    },
  ] as ServiceItem[],
  galleryImages: [
    {
      src: '/images/courier-express.jpg',
      title: 'Fast Doorstep Pickup',
      caption: 'Uniformed riders collecting parcels right from your home or office',
    },
    {
      src: '/images/courier-packing.jpg',
      title: 'Safe Sealing & Packing',
      caption: 'Careful taping, labeling & protective packaging for every box',
    },
    {
      src: '/images/courier-warehouse.jpg',
      title: 'Fast Sorting & Dispatch',
      caption: 'Organized Air & Surface hubs for on-time Pan-India delivery',
    },
    {
      src: '/images/support-team.jpg',
      title: 'Live Call & Tracking Desk',
      caption: 'Real dispatch coordinators updating you directly on WhatsApp',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      title: 'Call or WhatsApp Your Pickup Details',
      description:
        'Share your pickup address, drop city/pin code, and approximate parcel weight or size via phone call or WhatsApp.',
    },
    {
      step: '02',
      title: 'Instant Rate Quote & Doorstep Pickup',
      description:
        'We give you the exact Air or Surface courier rate upfront and dispatch a rider to pick up and seal your parcel at your doorstep.',
    },
    {
      step: '03',
      title: 'Live Tracking & Delivery Confirmation',
      description:
        'Receive your airway bill / tracking receipt on WhatsApp along with timely status updates and photo/signature proof on delivery.',
    },
  ],
  coverageAreas: [
    'Same-Day Local City Courier Pickup (30–60 Min Rider Arrival)',
    'Express Next-Day Air Courier to All Metro & Tier-1 Cities',
    'Pan-India Surface Parcel & Heavy Box Delivery (18,000+ Pin Codes)',
    'Sealed Legal, Banking, Office & University Document Dispatch',
    'Daily E-Commerce, Boutique & Small Business Parcel Pickups',
    'Fragile Items, Homemade Food Boxes & Family Gift Parcels',
  ],
  whyChooseUs: [
    {
      title: 'Doorstep Pickup in 30–60 Minutes',
      description:
        'Skip standing in long courier queues—call once and our rider collects the parcel straight from your home, shop, or office.',
    },
    {
      title: 'Real Human Support, Zero Bots',
      description:
        'Speak directly with our dispatch coordinator on call or WhatsApp for rate checks, urgent pickups, and live delivery status.',
    },
    {
      title: 'Upfront & Transparent Rates',
      description:
        'Know your exact per-kg Air or Surface shipping cost before pickup—zero surprise surcharges or hidden fees.',
    },
    {
      title: 'Safe Handling & Photo Proof',
      description:
        'Every document and box is sealed cleanly and tracked closely until we share delivery confirmation with you.',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      name: 'Amit Sharma',
      role: 'Chartered Accountant',
      city: 'Local Client',
      rating: 5,
      serviceUsed: 'Urgent Document Courier',
      comment:
        'Sent urgent signed audit documents across town—rider picked up within 25 minutes and shared delivery photo confirmation on WhatsApp.',
      date: '4 days ago',
    },
    {
      id: 'rev-2',
      name: 'Priya Verma',
      role: 'Boutique Owner',
      city: 'Daily Client',
      rating: 5,
      serviceUsed: 'Business Parcel Pickup',
      comment:
        'They handle all our daily boutique customer parcels across India. Always on time for pickup and very helpful with WhatsApp tracking.',
      date: '1 week ago',
    },
    {
      id: 'rev-3',
      name: 'Rajesh Gupta',
      role: 'Hardware Wholesaler',
      city: 'Commercial Account',
      rating: 5,
      serviceUsed: 'Bulk Cartons Delivery',
      comment:
        'Sent 4 heavy spare-parts cartons through Surface cargo. Transparent weight calculation, neat strapping, and delivered ahead of schedule.',
      date: '2 weeks ago',
    },
    {
      id: 'rev-4',
      name: 'Neha Kulkarni',
      role: 'HR Coordinator',
      city: 'Corporate Client',
      rating: 5,
      serviceUsed: 'Pan-India Air Express',
      comment:
        'Dispatched laptop kits and welcome boxes to remote employees in 5 different cities. Every box reached safely with zero follow-up headache.',
      date: '3 weeks ago',
    },
    {
      id: 'rev-5',
      name: 'Vikram Rathore',
      role: 'Home Sender',
      city: 'Verified Client',
      rating: 5,
      serviceUsed: 'Fragile & Gift Parcel',
      comment:
        'Had no packing box for a delicate family gift parcel. Their rider brought cardboard and bubble wrap right to our home and packed it neatly.',
      date: '1 month ago',
    },
    {
      id: 'rev-6',
      name: 'Sandeep Tiwari',
      role: 'Pharmacy Manager',
      city: 'Regular Client',
      rating: 5,
      serviceUsed: 'Same-Day Courier',
      comment:
        'One quick phone call and they arrange immediate pickup for urgent patient parcels. Best courier service when speed and reliability matter.',
      date: '1 month ago',
    },
  ] as ReviewItem[],
  faqs: [
    {
      question: 'How do I book a courier or parcel pickup on call?',
      answer:
        'Click any Call or WhatsApp button on this page (or fill the Quick Pickup form above). Share your pickup address, destination pin code, and approximate parcel weight—our rider will be dispatched right away.',
    },
    {
      question: 'How fast can you pick up my parcel from my doorstep?',
      answer:
        'For local city pickups, our courier rider usually arrives within 30 to 60 minutes of your confirmation call or WhatsApp message.',
    },
    {
      question: 'Do you handle both small documents and heavy parcel cartons?',
      answer:
        'Yes! We deliver confidential legal/office envelopes, personal gift boxes, fragile parcels, and heavy commercial cartons via both Air Express and economical Surface cargo across 18,000+ Indian pin codes.',
    },
    {
      question: 'What if I do not have packing boxes or tape ready?',
      answer:
        'Just let us know on the call or WhatsApp—our pickup team carries tamper-proof document pouches, tape, bubble wrap, and boxes so your parcel is packed safely at pickup.',
    },
    {
      question: 'What payment methods are accepted?',
      answer:
        'We accept UPI (Google Pay, PhonePe, Paytm), cash at pickup, bank transfer, and monthly consolidated GST billing for regular business clients.',
    },
  ] as FaqItem[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || siteConfig.contact.defaultWhatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${msg}`;
}
