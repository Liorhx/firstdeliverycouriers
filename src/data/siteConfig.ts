export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  eta: string;
  image: string;
  featured?: boolean;
  iconName: 'bed' | 'bus' | 'plane' | 'ticket' | 'truck' | 'headphones';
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
    tagline: 'Lodge, Bus, Airport, Ticket Bookings & Express Courier — All On One Call',
    description:
      'BookOnCall India — Instant phone & WhatsApp booking desk for Lodge & Room Stays, Bus Tickets, Airport & Flight Bookings, All Travel Tickets, and Express Doorstep Courier Services.',
    established: '2019',
  },
  contact: {
    // Update phoneDisplay, phoneHref, and whatsappNumber with the client's exact number
    phoneDisplay: '8292798682',
    phoneHref: 'tel:8292798682',
    whatsappNumber: '918292798682', // Country code + number without '+' or spaces
    defaultWhatsappMessage:
      'Hello BookOnCall India! I want to enquire about Lodge / Bus / Airport / Ticket Booking or Courier Pickup.',
    email: 'support@bookoncallindia.com',
    address: 'Shop No. 14, Ground Floor, Central Travel & Courier Hub, Main Road',
    city: 'Serving Local & All-India Routes',
    hours: 'Mon – Sun: 7:00 AM – 11:00 PM (Urgent Calls Supported)',
  },
  stats: [
    { value: '25,000+', label: 'Bookings & Deliveries' },
    { value: '99.2%', label: 'On-Time Confirmation' },
    { value: '5 Mins', label: 'Call & WhatsApp Response' },
    { value: '4.9 / 5', label: 'Customer Rating' },
  ],
  lodgeSpotlight: {
    badge: 'Most Requested • Instant Confirmation',
    title: 'Lodge & Stay Booking on a Single Call',
    subtitle: 'Clean AC / Non-AC Lodges, Family Rooms & Transit Stays Near Bus Stands, Stations & Airports',
    description:
      'Need a verified, safe, and budget-friendly lodge or room urgently? Just call or WhatsApp your check-in date, location, and guest count. We verify room availability in real time, share room photos & exact tariff upfront, and confirm your booking immediately.',
    image: '/images/lodge-booking.jpg',
    highlights: [
      'AC, Non-AC, Single, Double & Family Lodge Rooms',
      'Verified Clean Rooms Near Bus Stands, Railway Stations & Airports',
      'Transparent Per-Day Tariff — No Hidden Charges',
      'Instant Booking Slip Sent Directly on WhatsApp',
    ],
  },
  services: [
    {
      id: 'lodge-booking',
      title: 'Lodge Booking Call',
      subtitle: 'Verified Stays, AC / Non-AC & Family Rooms',
      description:
        'Book clean, comfortable lodges and budget hotels near railway stations, bus terminals, and city centers over a quick phone call or WhatsApp.',
      highlights: [
        'Instant room availability & photos on WhatsApp',
        'Hourly / full-day / family lodge options',
        'Zero middleman confusion & verified check-in',
      ],
      eta: 'Instant Confirm',
      image: '/images/lodge-booking.jpg',
      featured: true,
      iconName: 'bed',
    },
    {
      id: 'bus-booking',
      title: 'Bus Booking Call',
      subtitle: 'AC Sleeper, Volvo & Seater Coaches',
      description:
        'Call or message your travel route and date to book confirmed AC Sleeper, Volvo, Luxury Seater, and intercity bus seats with preferred seat choice.',
      highlights: [
        'Window & lower-sleeper seat preference',
        'All major state & private luxury operators',
        'Instant boarding pass sent on WhatsApp',
      ],
      eta: '5 Min Ticket',
      image: '/images/bus-booking.jpg',
      iconName: 'bus',
    },
    {
      id: 'airport-booking',
      title: 'Airport Booking Call',
      subtitle: 'Flight Tickets, Airport Cabs & Lounge Help',
      description:
        'Complete airport travel assistance—domestic & international flight bookings, on-time airport pickup/drop cabs, and terminal transfer coordination.',
      highlights: [
        'Best available airfares & baggage info',
        'On-time airport pickup & drop vehicle booking',
        '24/7 flight timing & rescheduling support',
      ],
      eta: 'Priority Desk',
      image: '/images/airport-booking.jpg',
      iconName: 'plane',
    },
    {
      id: 'tickets-booking',
      title: 'All Tickets Booking Call',
      subtitle: 'Train, Flight, Bus & Urgent Travel Tickets',
      description:
        'Skip complicated booking apps and payment failures. Tell us your route and passenger names—we book confirmed tickets and send PDF e-tickets to your WhatsApp.',
      highlights: [
        'Train, Flight & Intercity Bus tickets',
        'Single, family & group ticket bookings',
        'Fast cancellation & date-change assistance',
      ],
      eta: 'Fast E-Ticket',
      image: '/images/tickets-booking.jpg',
      iconName: 'ticket',
    },
    {
      id: 'courier-delivery',
      title: 'Courier & Parcel Delivery',
      subtitle: 'Same-Day Pickup & Pan-India Dispatch',
      description:
        'Doorstep pickup for urgent documents, luggage, personal parcels, and business cartons with sealed packing and live WhatsApp delivery updates.',
      highlights: [
        '30–60 min local doorstep pickup',
        'Pan-India Air & Surface parcel delivery',
        'Photo proof & signature confirmation',
      ],
      eta: 'Same Day / 1–4 Days',
      image: '/images/courier-handover.jpg',
      iconName: 'truck',
    },
    {
      id: 'dedicated-desk',
      title: '24×7 Call & WhatsApp Desk',
      subtitle: 'Direct Human Support — No Bots',
      description:
        'Speak directly with our booking and dispatch team anytime you need a lodge room, bus seat, flight ticket, or urgent courier pickup.',
      highlights: [
        'Direct call & WhatsApp coordination',
        'Transparent rates before confirmation',
        'Trusted by regular travelers & businesses',
      ],
      eta: 'Always Responsive',
      image: '/images/support-desk-1.jpg',
      iconName: 'headphones',
    },
  ] as ServiceItem[],
  galleryImages: [
    {
      src: '/images/lodge-booking.jpg',
      title: 'Lodge & Stay Booking Desk',
      caption: 'Clean, verified lodge rooms booked instantly over a call',
    },
    {
      src: '/images/support-team.jpg',
      title: 'Live Call & Booking Support',
      caption: 'Dedicated specialists handling bus, airport & ticket bookings',
    },
    {
      src: '/images/courier-packing.jpg',
      title: 'Careful Parcel Packing',
      caption: 'Safe sealing & doorstep courier dispatch',
    },
    {
      src: '/images/courier-warehouse.jpg',
      title: 'Express Dispatch & Logistics',
      caption: 'Fast sorting & reliable Pan-India delivery',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      title: 'Call or WhatsApp Your Requirement',
      description:
        'Tell us what you need—Lodge stay, Bus ticket, Airport/Flight booking, Travel ticket, or Courier pickup—along with date, route, or destination.',
    },
    {
      step: '02',
      title: 'Get Instant Options & Exact Price',
      description:
        'We check live availability right away, share lodge room details, seat options, flight timings, or courier charges with zero hidden fees.',
    },
    {
      step: '03',
      title: 'Instant Confirmation on WhatsApp',
      description:
        'Receive your confirmed lodge booking slip, bus/flight/train e-ticket PDF, or courier dispatch receipt directly on your WhatsApp.',
    },
  ],
  coverageAreas: [
    'Lodge & Hotel Bookings near Major Bus Stands, Stations & City Centers',
    'AC Sleeper & Volvo Bus Routes Across All Major Cities',
    'Domestic & International Airport Ticket & Cab Transfers',
    'Train, Flight & Multi-City Group Ticket Reservations',
    'Same-Day Local Courier Pickup (30–60 Min Arrival)',
    'Pan-India Parcel & Document Delivery (18,000+ Pin Codes)',
  ],
  whyChooseUs: [
    {
      title: 'One Call For Every Travel & Courier Need',
      description:
        'No need to juggle 5 different apps—book your lodge, bus, airport ticket, or send a parcel from one trusted contact.',
    },
    {
      title: 'Real Human Support, Zero Bots',
      description:
        'Talk directly to our team on phone or WhatsApp for seat preferences, late check-ins, flight changes, or urgent parcel tracking.',
    },
    {
      title: 'Upfront & Transparent Rates',
      description:
        'We share exact lodge tariffs, ticket prices, and courier charges before confirming—zero surprise fees.',
    },
    {
      title: 'Verified Stays & Safe Parcels',
      description:
        'Every lodge partner is vetted for cleanliness and safety, and every courier parcel is sealed and tracked until delivery.',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      name: 'Vikram Rathore',
      role: 'Frequent Traveler',
      city: 'Verified Client',
      rating: 5,
      serviceUsed: 'Lodge Booking Call',
      comment:
        'Reached late at night and needed a clean family lodge near the station. Called once, got room photos on WhatsApp in 3 minutes, and checked in smoothly without any hassle.',
      date: '1 week ago',
    },
    {
      id: 'rev-2',
      name: 'Priya Verma',
      role: 'Boutique Owner',
      city: 'Daily Client',
      rating: 5,
      serviceUsed: 'Courier & Tickets',
      comment:
        'They handle both our daily boutique parcel couriers and all our family bus & train ticket bookings. Always responsive on WhatsApp and super honest with rates.',
      date: '2 weeks ago',
    },
    {
      id: 'rev-3',
      name: 'Rajesh Gupta',
      role: 'Business Traveler',
      city: 'Verified Client',
      rating: 5,
      serviceUsed: 'Airport Booking Call',
      comment:
        'Booked my morning flight ticket plus airport pickup cab and a nearby lodge for my colleague on a single call. Everything was coordinated on time.',
      date: '3 weeks ago',
    },
    {
      id: 'rev-4',
      name: 'Neha Kulkarni',
      role: 'HR Coordinator',
      city: 'Corporate Account',
      rating: 5,
      serviceUsed: 'Bus Booking Call',
      comment:
        'Booked 6 AC Volvo sleeper seats for our staff trip on short notice. Got lower berths together and instant e-tickets on WhatsApp within 10 minutes.',
      date: '1 month ago',
    },
    {
      id: 'rev-5',
      name: 'Amit Sharma',
      role: 'Chartered Accountant',
      city: 'Local Client',
      rating: 5,
      serviceUsed: 'Courier Delivery',
      comment:
        'Sent urgent signed audit documents across the city—rider picked up within 25 minutes and shared delivery photo confirmation on WhatsApp.',
      date: '1 month ago',
    },
    {
      id: 'rev-6',
      name: 'Sandeep Tiwari',
      role: 'Family Traveler',
      city: 'Verified Client',
      rating: 5,
      serviceUsed: 'Tickets Booking Call',
      comment:
        'Best service for urgent tickets and lodge stays when traveling with elders. One phone call and they take care of everything clearly.',
      date: '2 months ago',
    },
  ] as ReviewItem[],
  faqs: [
    {
      question: 'How do I book a Lodge, Bus, Airport, or Travel Ticket on call?',
      answer:
        'Click any Call or WhatsApp button on this page (or fill the Quick Booking form above). Tell us your travel dates, city/route, or lodge stay requirement—we share live options & rates in minutes and confirm right away.',
    },
    {
      question: 'Can I see lodge room details before confirming?',
      answer:
        'Yes! Before confirming any lodge booking, we share room type (AC/Non-AC/Family), location details, photos when available, and the exact tariff on WhatsApp.',
    },
    {
      question: 'How fast do I receive my bus, flight, or train ticket?',
      answer:
        'As soon as you approve the fare and passenger details, we book the ticket and send the official PDF e-ticket / PNR slip directly to your WhatsApp within minutes.',
    },
    {
      question: 'Do you still provide doorstep courier & parcel delivery?',
      answer:
        'Yes! Alongside lodge, bus, airport, and ticket bookings, we provide 30–60 minute local courier pickup, urgent document dispatch, and Pan-India parcel delivery.',
    },
    {
      question: 'What payment methods are accepted?',
      answer:
        'We accept UPI (Google Pay, PhonePe, Paytm), bank transfer, cash at pickup/desk, and monthly consolidated billing for regular corporate clients.',
    },
  ] as FaqItem[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || siteConfig.contact.defaultWhatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${msg}`;
}
