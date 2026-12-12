export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  eta: string;
  iconName: 'zap' | 'truck' | 'file-text' | 'package' | 'shield' | 'building';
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
    name: 'First Delivery Couriers',
    shortName: 'First Delivery',
    tagline: 'Fast, Safe & On-Time Doorstep Courier Services',
    description:
      'Trusted local same-day pickup, domestic parcel delivery, urgent document dispatch, and business logistics with live WhatsApp & phone support.',
    established: '2019',
  },
  contact: {
    // Update phoneDisplay, phoneHref, and whatsappNumber with the client's exact number
    phoneDisplay: '+91 98765 43210',
    phoneHref: 'tel:+919876543210',
    whatsappNumber: '919876543210', // Country code + number without '+' or spaces
    defaultWhatsappMessage:
      'Hello First Delivery Couriers! I would like to book a courier pickup and get a rate quote.',
    email: 'support@firstdeliverycouriers.com',
    address: 'Shop No. 14, Ground Floor, Central Market Logistics Hub, Sector 18, Main Road',
    city: 'Serving Local & Pan-India Routes',
    hours: 'Mon – Sun: 8:00 AM – 9:30 PM',
  },
  stats: [
    { value: '25,000+', label: 'Parcels Delivered' },
    { value: '99.2%', label: 'On-Time Delivery' },
    { value: '30 Mins', label: 'Avg. Pickup Time' },
    { value: '4.9 / 5', label: 'Customer Rating' },
  ],
  services: [
    {
      id: 'same-day',
      title: 'Same-Day Express Courier',
      subtitle: 'Local & Citywide Urgent Dispatch',
      description:
        'Need a parcel or urgent item delivered today? Our riders pick up from your doorstep within 30–60 minutes and deliver directly across the city.',
      highlights: ['Doorstep pickup in 30–60 mins', 'Direct point-to-point transit', 'Live WhatsApp status updates'],
      eta: '2 – 5 Hours',
      iconName: 'zap',
    },
    {
      id: 'domestic',
      title: 'Pan-India Domestic Parcels',
      subtitle: 'Air & Surface Cargo Nationwide',
      description:
        'Reliable next-day air and economical surface shipping for boxes, personal luggage, gifts, and commercial consignments to 18,000+ pin codes.',
      highlights: ['Air Express & Surface options', 'Tamper-evident packaging', 'Photo proof on delivery'],
      eta: '1 – 4 Days',
      iconName: 'truck',
    },
    {
      id: 'documents',
      title: 'Urgent Document & Legal Courier',
      subtitle: 'Passports, Contracts & Office Files',
      description:
        'Waterproof document sleeves and sealed chain-of-custody handling for bank papers, legal agreements, certificates, and corporate mail.',
      highlights: ['Waterproof sealed envelopes', 'Signature confirmation', 'Priority desk-to-desk delivery'],
      eta: 'Same Day / Next Day',
      iconName: 'file-text',
    },
    {
      id: 'fragile',
      title: 'Fragile & High-Value Care',
      subtitle: 'Electronics, Glassware & Medical Items',
      description:
        'Extra-cushioned bubble wrap, corrugated boxing, and dedicated careful handling so delicate items arrive in 100% intact condition.',
      highlights: ['Multi-layer bubble cushioning', 'Fragile-marked safe transit', 'Dedicated rider handling'],
      eta: 'Priority Handling',
      iconName: 'shield',
    },
    {
      id: 'business',
      title: 'Business & E-Commerce Dispatch',
      subtitle: 'Daily Pickups for Shops & D2C Brands',
      description:
        'Scheduled daily pickups, bulk carton rates, and instant WhatsApp coordination for boutiques, pharmacies, wholesalers, and online sellers.',
      highlights: ['Volume discount pricing', 'Daily scheduled pickup slot', 'Single-point WhatsApp billing'],
      eta: 'Custom SLA',
      iconName: 'building',
    },
    {
      id: 'packaging',
      title: 'Doorstep Packing & Heavy Boxes',
      subtitle: 'Home Shifting Boxes & Luggage',
      description:
        'Sending excess baggage, books, or heavy cartons? We bring packing tape and boxes right to your gate and weigh transparently in front of you.',
      highlights: ['Transparent digital weighing', 'Boxes & taping support', 'No hidden surcharges'],
      eta: '2 – 5 Days',
      iconName: 'package',
    },
  ] as ServiceItem[],
  workflowSteps: [
    {
      step: '01',
      title: 'Call or Message on WhatsApp',
      description:
        'Share your pickup location, drop city/pin code, and approximate parcel weight via WhatsApp or a quick phone call for an instant quote.',
    },
    {
      step: '02',
      title: 'Fast Doorstep Pickup',
      description:
        'Our verified courier executive arrives at your home, shop, or office—packs and seals your parcel safely if needed, and shares the dispatch receipt.',
    },
    {
      step: '03',
      title: 'Safe Delivery & Confirmation',
      description:
        'Receive real-time progress updates on WhatsApp and instant photo/signature confirmation once the parcel is handed over to the recipient.',
    },
  ],
  coverageAreas: [
    'Local City & Metro Zones (Same-Day)',
    'Delhi NCR, Noida, Gurugram & Faridabad',
    'Mumbai, Pune, Ahmedabad & Surat',
    'Bengaluru, Hyderabad & Chennai',
    'Lucknow, Kanpur, Jaipur & Chandigarh',
    'Kolkata, Patna, Indore & 18,000+ Pin Codes',
  ],
  whyChooseUs: [
    {
      title: 'Direct Owner-Managed Accountability',
      description:
        'No endless IVR bots or lost tickets. Speak directly to us on call or WhatsApp from pickup to final delivery.',
    },
    {
      title: 'Transparent, Upfront Pricing',
      description:
        'Know the exact courier charge before pickup. Zero hidden fuel, handling, or surprise doorstep fees.',
    },
    {
      title: 'Punctual Pickup Guarantee',
      description:
        'When we commit a pickup window, our rider reaches your doorstep on time so your schedule never stalls.',
    },
    {
      title: 'Careful Tamper-Proof Handling',
      description:
        'Every envelope and carton is sealed cleanly and handled upright from start to finish.',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      name: 'Amit Sharma',
      role: 'Chartered Accountant',
      city: 'Local Client',
      rating: 5,
      serviceUsed: 'Document Courier',
      comment:
        'Sent signed tax audit files across town on an urgent deadline. Their rider picked up within 25 minutes and shared delivery photo confirmation on WhatsApp before 4 PM.',
      date: '2 weeks ago',
    },
    {
      id: 'rev-2',
      name: 'Priya Verma',
      role: 'Boutique Store Owner',
      city: 'Daily Business Partner',
      rating: 5,
      serviceUsed: 'E-Commerce Dispatch',
      comment:
        'We switched all our daily customer orders to First Delivery Couriers six months ago. Zero lost parcels, fair rates, and instant response whenever we call.',
      date: '1 month ago',
    },
    {
      id: 'rev-3',
      name: 'Rajesh Gupta',
      role: 'Verified Customer',
      city: 'Pan-India Parcel',
      rating: 5,
      serviceUsed: 'Fragile Care',
      comment:
        'Shipped a laptop and delicate glass gift box to Bengaluru. They brought bubble wrap to my house, packed it neatly in front of me, and it arrived in 48 hours without a scratch.',
      date: '3 weeks ago',
    },
    {
      id: 'rev-4',
      name: 'Neha Kulkarni',
      role: 'HR Manager',
      city: 'Corporate Account',
      rating: 5,
      serviceUsed: 'Same-Day Express',
      comment:
        'Super dependable for employee onboarding kits and urgent office hardware deliveries. Booking takes 30 seconds on WhatsApp.',
      date: '1 month ago',
    },
    {
      id: 'rev-5',
      name: 'Sandeep Tiwari',
      role: 'Medical Distributor',
      city: 'Bulk Cargo',
      rating: 5,
      serviceUsed: 'Business Dispatch',
      comment:
        'Very honest pricing and punctual pickup boys. Even during festive rush they kept their delivery commitment.',
      date: '2 months ago',
    },
    {
      id: 'rev-6',
      name: 'Ananya Roy',
      role: 'Student',
      city: 'Luggage & Books',
      rating: 4,
      serviceUsed: 'Domestic Parcel',
      comment:
        'Sent two heavy cartons of books and clothes back home after hostel vacating. Much cheaper than big apps and no confusing pickup rules.',
      date: '3 months ago',
    },
  ] as ReviewItem[],
  faqs: [
    {
      question: 'How do I book a courier pickup?',
      answer:
        'Simply click any WhatsApp or Call button on this page, or fill out the Quick Quote form at the top. Share your pickup address, drop pin code/city, and parcel weight—we confirm the rate immediately and assign a rider.',
    },
    {
      question: 'How fast can you pick up my parcel?',
      answer:
        'For local city pickups during working hours (8:00 AM – 9:30 PM), our rider typically reaches your doorstep within 30 to 60 minutes.',
    },
    {
      question: 'Do you provide packaging materials if I do not have a box?',
      answer:
        'Yes! Let us know on WhatsApp or call before pickup and our executive will bring waterproof flyer bags, tape, bubble wrap, or corrugated cartons.',
    },
    {
      question: 'How do I track my courier after pickup?',
      answer:
        'You receive a dispatch receipt photo at pickup and regular tracking updates directly on WhatsApp, plus delivery confirmation once handed over.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept UPI (Google Pay, PhonePe, Paytm), cash at pickup, bank transfer, and monthly consolidated billing for regular business clients.',
    },
  ] as FaqItem[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || siteConfig.contact.defaultWhatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${msg}`;
}
