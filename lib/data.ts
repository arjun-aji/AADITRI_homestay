export const SITE_CONFIG = {
  brandName: "Aaditri Villa Inn – Varkala",
  shortName: "Aaditri Villa Inn",
  parentBrand: "Sree Adhinath Group LLP",
  location: "Varkala, Thiruvananthapuram – 695141",
  phoneDisplay: "+91 70341 69495",
  phoneHref: "tel:+917034169495",
  whatsappNumber: "917034169495",
  email: "info@adhinathgroup.com",
  mainSiteUrl: "https://www.sreeadhinathgroup.com", // Replace with live Sree Adhinath Group LLP travel & forex URL
  siteUrl: "https://homestay.sreeadhinathgroup.com",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
} as const;

export const IMAGES = {
  hero1: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/hero-1.jpg",
    alt: "Warm luxury bedroom at Aaditri Villa Inn in Varkala opening onto a palm-lined balcony",
  },
  hero2: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/hero-2.jpg",
    alt: "Serene homestay guest suite with handcrafted wooden decor and soft natural light",
  },
  about1: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/about-1.jpg",
    alt: "Shaded Kerala veranda with woven cane armchairs overlooking a lush green lawn",
  },
  about2: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/about-2.jpg",
    alt: "Tropical stone garden pathway surrounded by palms leading to the homestay",
  },
  roomDuplex: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/room-duplex.jpg",
    alt: "Spacious two-level Duplex Room with wooden staircase, loft seating, and king bed",
  },
  roomDeluxe: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/hero-1.jpg",
    alt: "Deluxe Room with comfortable king bedding, warm lighting, and balcony view",
  },
  roomFamily: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/hero-2.jpg",
    alt: "Family Suite offering generous living space and tranquil garden ambiance",
  },
  pkgVarkala: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/pkg-varkala.jpg",
    alt: "Golden sunset over Varkala red cliffs, swaying palms, and the Arabian Sea",
  },
  pkgDaytrip: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/pkg-daytrip.jpg",
    alt: "Traditional wooden Kerala houseboat gliding along peaceful palm-fringed backwaters",
  },
  pkgSightseeing: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/pkg-sightseeing.jpg",
    alt: "Historic Kerala temple architecture nestled amidst serene greenery",
  },
  pkgAdventure: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/pkg-adventure.jpg",
    alt: "Kayaking adventure through calm tropical backwaters near Varkala",
  },
  bannerPool: {
    src: "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/banner-pool.jpg",
    alt: "Warm evening courtyard plunge pool with timber loungers at Aaditri Villa Inn",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Packages", href: "#packages" },
  { label: "Amenities", href: "#amenities" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Packages", href: "#packages" },
  { label: "Amenities", href: "#amenities" },
  { label: "About", href: "#about" },
];

export type HighlightItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: "location" | "bed" | "wifi" | "ac" | "breakfast" | "parking";
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "prime-location",
    title: "Prime Location",
    subtitle: "Close to Varkala Beach",
    icon: "location",
  },
  {
    id: "comfortable-stays",
    title: "Comfortable Stays",
    subtitle: "Well-designed rooms",
    icon: "bed",
  },
  {
    id: "free-wifi",
    title: "Free Wi-Fi",
    subtitle: "Stay connected always",
    icon: "wifi",
  },
  {
    id: "air-conditioning",
    title: "Air Conditioning",
    subtitle: "Comfort in every season",
    icon: "ac",
  },
  {
    id: "breakfast",
    title: "Breakfast on Request",
    subtitle: "Fresh & delicious meals",
    icon: "breakfast",
  },
  {
    id: "parking",
    title: "Parking Facility",
    subtitle: "Hassle-free parking",
    icon: "parking",
  },
];

export type RoomAmenity = {
  label: string;
  icon: "guests" | "bed" | "occupancy" | "view" | "ac" | "breakfast";
};

export type Room = {
  id: string;
  name: string;
  pricePerNight: number;
  priceFormatted: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  highlights: string[];
  amenities: RoomAmenity[];
};

export const ROOMS: Room[] = [
  {
    id: "duplex-room",
    name: "Duplex Room",
    pricePerNight: 4500,
    priceFormatted: "₹4,500",
    description:
      "Spacious two-level room, ideal for families and longer stays with modern comforts.",
    image: IMAGES.roomDuplex,
    highlights: [
      "Private timber staircase leading to a serene mezzanine lounge",
      "En-suite modern bathroom with rain shower & organic bath essentials",
      "Work-friendly nook with high-speed Wi-Fi and warm ambient lighting",
    ],
    amenities: [
      { label: "UP TO 4 GUESTS", icon: "guests" },
      { label: "GARDEN VIEW", icon: "view" },
      { label: "DUPLEX STAY", icon: "bed" },
      { label: "AIR CONDITIONING", icon: "ac" },
      { label: "2 ADULTS • 2 CHILDREN", icon: "occupancy" },
      { label: "BREAKFAST ON REQUEST", icon: "breakfast" },
    ],
  },
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    pricePerNight: 3200,
    priceFormatted: "₹3,200",
    description:
      "Thoughtfully appointed room with warm timber accents, cozy balcony seating, and calm garden views.",
    image: IMAGES.roomDeluxe,
    highlights: [
      "Plush king-size bed dressed in breathable cotton linens",
      "Private balcony with cane seating overlooking coconut palms",
      "Tea & coffee kettle, wardrobe storage, and quiet workspace",
    ],
    amenities: [
      { label: "UP TO 2 GUESTS", icon: "guests" },
      { label: "BALCONY VIEW", icon: "view" },
      { label: "KING BED", icon: "bed" },
      { label: "AIR CONDITIONING", icon: "ac" },
      { label: "2 ADULTS", icon: "occupancy" },
      { label: "BREAKFAST ON REQUEST", icon: "breakfast" },
    ],
  },
  {
    id: "family-suite",
    name: "Family Suite",
    pricePerNight: 5500,
    priceFormatted: "₹5,500",
    description:
      "Generous suite crafted for families seeking extra living space, privacy, and unhurried Varkala mornings.",
    image: IMAGES.roomFamily,
    highlights: [
      "Interconnected sleeping zones with king and twin bedding",
      "Spacious lounge area ideal for family gatherings and relaxing evenings",
      "Direct access to peaceful courtyard seating and dining on request",
    ],
    amenities: [
      { label: "UP TO 5 GUESTS", icon: "guests" },
      { label: "COURTYARD VIEW", icon: "view" },
      { label: "KING + TWIN BEDS", icon: "bed" },
      { label: "AIR CONDITIONING", icon: "ac" },
      { label: "4 ADULTS • 1 CHILD", icon: "occupancy" },
      { label: "BREAKFAST ON REQUEST", icon: "breakfast" },
    ],
  },
];

export type TourPackage = {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  description?: string;
  image: {
    src: string;
    alt: string;
  };
};

export const PACKAGES: TourPackage[] = [
  {
    id: "varkala-sightseeing",
    title: "Varkala Sightseeing",
    subtitle: "Beaches \u2022 Cliffs \u2022 Local Attractions",
    duration: "Half / Full Day",
    description: "Explore the best beaches, cliffs & local attractions.",
    image: IMAGES.pkgSightseeing,
  },
  {
    id: "varkala-packages",
    title: "Varkala Packages",
    subtitle: "Stay \u2022 Sightseeing \u2022 Weekend Escapes",
    duration: "1\u20133 Nights",
    description: "Premium multi-day stay and experience packages in Varkala.",
    image: IMAGES.pkgVarkala,
  },
  {
    id: "day-trips",
    title: "Day Trips",
    subtitle: "Hill Stations \u2022 Temples \u2022 Backwaters",
    duration: "Full Day",
    description: "Perfect one-day getaways around Kerala.",
    image: IMAGES.pkgDaytrip,
  },
  {
    id: "backwater-experiences",
    title: "Backwater Experiences",
    subtitle: "Houseboats \u2022 Canoes \u2022 Lagoons",
    duration: "Half / Full Day",
    description: "Cruise through serene backwaters & lagoons.",
    image: IMAGES.pkgDaytrip,
  },
  {
    id: "adventure-activities",
    title: "Adventure Activities",
    subtitle: "Kayaking \u2022 Mangrove Trails \u2022 Water Sports",
    duration: "Half Day",
    description: "Thrilling activities for adventure lovers.",
    image: IMAGES.pkgAdventure,
  },
];

export type PackageIconKey =
  | "waves"
  | "palmtree"
  | "utensils"
  | "sparkles"
  | "camera"
  | "compass"
  | "sun"
  | "coffee"
  | "leaf"
  | "car";

export type PackageFeatureItem = {
  icon: PackageIconKey;
  label: string;
};

export type PackageWhyChooseItem = {
  icon: PackageIconKey;
  title: string;
};

export type PackageItineraryStop = {
  timeOrDay: string;
  title: string;
  description: string;
};

export type PackageItem = {
  id: string;
  slug: string;
  categoryId: string;
  title: string;
  subtitle: string;
  duration: string;
  price: number;
  priceFormatted: string;
  priceUnit: string;
  location: string;
  shortDescription: string;
  aboutHeading?: string;
  overview: string;
  image: {
    src: string;
    alt: string;
  };
  gallery?: Array<{
    src: string;
    alt: string;
  }>;
  features?: PackageFeatureItem[];
  whyChoose?: PackageWhyChooseItem[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: PackageItineraryStop[];
};

export const DEFAULT_PACKAGE_FEATURES: PackageFeatureItem[] = [
  { icon: "waves", label: "Cliff Views" },
  { icon: "palmtree", label: "Beaches" },
  { icon: "utensils", label: "Cafés & Dining" },
  { icon: "sparkles", label: "Relax & Unwind" },
  { icon: "camera", label: "Local Exploration" },
];

export const DEFAULT_PACKAGE_WHY_CHOOSE: PackageWhyChooseItem[] = [
  { icon: "palmtree", title: "Scenic Cliff & Beach Views" },
  { icon: "coffee", title: "Vibrant Cafés & Local Culture" },
  { icon: "leaf", title: "A Perfect Short Getaway" },
];

export function resolvePackageMediaAndDetails(pkg: PackageItem) {
  const gallery =
    pkg.gallery && pkg.gallery.length > 0
      ? pkg.gallery
      : [
          pkg.image,
          IMAGES.about1,
          IMAGES.hero1,
          IMAGES.bannerPool,
        ];

  const features =
    pkg.features && pkg.features.length > 0
      ? pkg.features
      : DEFAULT_PACKAGE_FEATURES;

  const whyChoose =
    pkg.whyChoose && pkg.whyChoose.length > 0
      ? pkg.whyChoose
      : DEFAULT_PACKAGE_WHY_CHOOSE;

  const aboutHeading =
    pkg.aboutHeading?.trim() || `Experience ${pkg.title}`;

  return { gallery, features, whyChoose, aboutHeading };
}

export const PACKAGE_ITEMS: PackageItem[] = [
  {
    id: "varkala-sightseeing--golden-island-canoe-boating",
    slug: "golden-island-canoe-boating",
    categoryId: "varkala-sightseeing",
    title: "Golden Island Canoe Boating Experience from Varkala",
    subtitle: "Explore Kerala's Hidden Island by Traditional Canoe",
    duration: "2-3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Golden Island, Varkala, Kerala, India",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Golden Island Canoe Boating Experience",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. After a short scenic drive, you'll arrive at Golden Island, where your experienced local boatman welcomes you aboard a traditional canoe. As you gently paddle through the calm backwaters, you'll pass coconut groves, small fishing villages, lush greenery, and quiet waterways rarely visited by large tourist groups. Along the way, enjoy spectacular views, observe local wildlife, and experience the relaxed rhythm of village life that has remained unchanged for generations. Take your time to enjoy the peaceful surroundings, capture stunning photographs, and immerse yourself in one of Kerala's most authentic backwater destinations before returning comfortably to Varkala. Escape the crowds and discover one of Varkala's best-kept secrets with our Golden Island Canoe Boating Experience. Nestled amidst Kerala's peaceful backwaters, Golden Island is a hidden paradise surrounded by lush coconut groves, mangrove forests, and tranquil waterways. This relaxing canoe journey offers a unique opportunity to experience the authentic beauty of Kerala while gliding through calm canals in a traditional country canoe. Located just a short drive from Varkala, Golden Island is the perfect destination for nature lovers, couples, families, bird watchers, and photographers seeking a peaceful escape. As you cruise through narrow backwater channels, you'll witness traditional village life, spot native birds, admire tropical vegetation, and enjoy the unspoiled beauty of Kerala's countryside.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgSightseeing, IMAGES.pkgVarkala, IMAGES.about1, IMAGES.about2],
    features: [{"icon": "camera", "label": "Local Spots"}, {"icon": "waves", "label": "Coastal Cliffs"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "car", "label": "Private Transfers"}, {"icon": "compass", "label": "Guided Tours"}],
    whyChoose: [{"icon": "camera", "title": "Curated Local Landmarks"}, {"icon": "car", "title": "Comfortable Private Pickup"}, {"icon": "sun", "title": "Flexible Morning & Evening Slots"}],
    highlights: ["Traditional country canoe boating", "Explore the peaceful Golden Island backwaters", "Cruise through scenic canals and coconut plantations", "Experience authentic Kerala village life", "Bird watching and nature photography"],
    inclusions: ["Hotel pickup and drop-off", "Private transportation", "Traditional canoe boating", "Experienced local boatman", "Drinking water"],
    exclusions: ["Meals and refreshments", "Personal expenses", "Optional activities", "Travel insurance"],
    itinerary: [{"timeOrDay": "09:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your hotel"}, {"timeOrDay": "10:00 AM", "title": "Arrival", "description": "Arrival at Golden Island"}, {"timeOrDay": "10:15 AM", "title": "Canoe Ride", "description": "Traditional canoe boating experience"}, {"timeOrDay": "10:45 AM", "title": "Free Time", "description": "Free time for photography and relaxation"}, {"timeOrDay": "11:30 AM", "title": "Return", "description": "Return journey to Varkala"}, {"timeOrDay": "12:00 PM", "title": "Drop-off", "description": "Drop-off at your accommodation"}],
  },
  {
    id: "varkala-sightseeing--jatayu-earth-center-tour",
    slug: "jatayu-earth-center-tour",
    categoryId: "varkala-sightseeing",
    title: "Jatayu Earth Center Tour from Varkala",
    subtitle: "Visit the World's Largest Bird Sculpture and Kerala's Premier Adventure Destination",
    duration: "7 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Chadayamangalam, Kerala, India",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Jatayu Earth Center Tour",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. Enjoy a scenic drive through Kerala's countryside before arriving at Jatayu Earth Center. Take the cable car to the summit and marvel at the impressive Jatayu sculpture, symbolizing courage, sacrifice, and protection. Spend time exploring the hilltop, enjoying breathtaking viewpoints, learning about the mythology behind the monument, and participating in optional adventure activities. After exploring the park, relax and enjoy refreshments before returning comfortably to Varkala. Discover one of Kerala's most iconic attractions with our Jatayu Earth Center Tour from Varkala. Located amidst the scenic hills of Chadayamangalam, Jatayu Earth Center is home to the world's largest bird sculpture, inspired by the legendary eagle Jatayu from the Indian epic Ramayana. Combining mythology, nature, adventure, and breathtaking panoramic views, this destination offers an unforgettable experience for visitors of all ages. Just a comfortable drive from Varkala, the Jatayu Earth Center is much more than a sightseeing destination. Guests can enjoy a thrilling cable car ride to the hilltop, admire the magnificent sculpture, explore interactive exhibits, walk through beautifully landscaped surroundings, and experience exciting adventure activities such as ziplining, rock climbing, archery, and more (activities subject to availability).",
    image: IMAGES.pkgSightseeing,
    gallery: [IMAGES.pkgSightseeing, IMAGES.pkgVarkala, IMAGES.about1, IMAGES.about2],
    features: [{"icon": "camera", "label": "Local Spots"}, {"icon": "waves", "label": "Coastal Cliffs"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "car", "label": "Private Transfers"}, {"icon": "compass", "label": "Guided Tours"}],
    whyChoose: [{"icon": "camera", "title": "Curated Local Landmarks"}, {"icon": "car", "title": "Comfortable Private Pickup"}, {"icon": "sun", "title": "Flexible Morning & Evening Slots"}],
    highlights: ["Visit the world's largest bird sculpture", "Scenic cable car ride to the hilltop", "Explore the legendary story of Jatayu from the Ramayana", "Spectacular panoramic views of Kerala", "Adventure activities (optional)"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Experienced local driver", "Flexible sightseeing itinerary", "Drinking water"],
    exclusions: ["Entry tickets", "Cable car tickets", "Adventure activity charges", "Meals and refreshments", "Personal expenses"],
    itinerary: [{"timeOrDay": "08:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your hotel in Varkala."}, {"timeOrDay": "10:00 AM", "title": "Arrival", "description": "Arrival at Jatayu Earth Center."}, {"timeOrDay": "10:15 AM", "title": "Cable Car", "description": "Cable car ride to the hilltop."}, {"timeOrDay": "10:30 AM - 01:00 PM", "title": "Explore", "description": "Explore the Jatayu sculpture, viewpoints, gardens, and optional adventure activities."}, {"timeOrDay": "01:00 PM", "title": "Lunch", "description": "Lunch break (optional)."}, {"timeOrDay": "02:00 PM", "title": "Return", "description": "Begin return journey."}],
  },
  {
    id: "varkala-sightseeing--kappil-beach-lake-trip",
    slug: "kappil-beach-lake-trip",
    categoryId: "varkala-sightseeing",
    title: "Kappil Beach & Lake Trip from Varkala",
    subtitle: "Discover the Perfect Meeting Point of Beach, Lake, and Backwaters",
    duration: "3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Kappil, Kerala, India",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Kappil Beach & Lake Trip",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. After a short scenic drive, you'll arrive at Kappil Beach, where you can enjoy stunning coastal views and relax away from the busy tourist areas. Continue to Kappil Bridge, one of the region's most photographed landmarks, offering spectacular views of the Arabian Sea on one side and the tranquil lake and backwaters on the other. Spend time walking along the beach, enjoying the peaceful surroundings, and capturing memorable photographs before returning to Varkala. Guests may also choose to combine this trip with nearby attractions such as Golden Island, Mangrove Forest Kayaking, or Varkala Cliff for a customized sightseeing experience. Experience one of the most scenic destinations near Varkala with our Kappil Beach & Lake Trip. Just a short drive from Aaditri Villa Inn, Kappil is a breathtaking location where the Arabian Sea, a tranquil freshwater lake, and Kerala's peaceful backwaters come together to create one of the most picturesque landscapes in South India. Known for its golden sandy beach, calm waters, scenic bridge, and spectacular sunsets, Kappil is the perfect getaway for couples, families, solo travellers, and photography enthusiasts. Whether you want to relax by the beach, enjoy panoramic views from Kappil Bridge, take a peaceful walk along the shoreline, or experience the beauty of Kerala's backwaters, this tour offers the perfect combination of nature and relaxation.",
    image: IMAGES.pkgSightseeing,
    gallery: [IMAGES.pkgSightseeing, IMAGES.pkgVarkala, IMAGES.about1, IMAGES.about2],
    features: [{"icon": "camera", "label": "Local Spots"}, {"icon": "waves", "label": "Coastal Cliffs"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "car", "label": "Private Transfers"}, {"icon": "compass", "label": "Guided Tours"}],
    whyChoose: [{"icon": "camera", "title": "Curated Local Landmarks"}, {"icon": "car", "title": "Comfortable Private Pickup"}, {"icon": "sun", "title": "Flexible Morning & Evening Slots"}],
    highlights: ["Visit the beautiful Kappil Beach", "Enjoy panoramic views from Kappil Bridge", "Explore the peaceful Kappil Lake", "Experience Kerala's scenic backwaters", "Relax on a less crowded beach"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned vehicle", "Experienced local driver", "Flexible sightseeing itinerary", "Drinking water"],
    exclusions: ["Meals and refreshments", "Optional boating activities", "Personal expenses", "Entry fees (if applicable)"],
    itinerary: [{"timeOrDay": "08:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your hotel"}, {"timeOrDay": "09:00 AM", "title": "Arrival", "description": "Arrival at Kappil Beach"}, {"timeOrDay": "09:15 AM", "title": "Beach Walk", "description": "Beach walk and sightseeing"}, {"timeOrDay": "10:00 AM", "title": "Kappil Bridge", "description": "Visit Kappil Bridge"}, {"timeOrDay": "10:30 AM", "title": "Explore Lake", "description": "Explore Kappil Lake and surrounding viewpoints"}, {"timeOrDay": "11:30 AM", "title": "Free Time", "description": "Free time for photography and relaxation"}],
  },
  {
    id: "varkala-sightseeing--mangrove-forest-sunrise-kayaking-varkala",
    slug: "mangrove-forest-sunrise-kayaking-varkala",
    categoryId: "varkala-sightseeing",
    title: "Mangrove Forest Sunrise Kayaking from Varkala",
    subtitle: "Experience the Magic of Sunrise on Kerala's Peaceful Backwaters",
    duration: "3.5 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests.",
    aboutHeading: "Mangrove Forest Sunrise Kayaking",
    overview: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests. After a short safety briefing, paddle through calm backwaters as the rising sun transforms the landscape into a spectacular natural paradise. Discover hidden waterways, observe native wildlife, capture stunning sunrise photographs, and experience one of Kerala's most rewarding eco-adventures. Start your day with one of the most unforgettable nature experiences near Varkala. Paddle through tranquil mangrove waterways as the first rays of sunlight illuminate Kerala's peaceful backwaters. Led by experienced local guides, this beginner-friendly kayaking adventure offers calm waters, abundant birdlife, breathtaking sunrise photography, and an opportunity to discover Kerala's fascinating mangrove ecosystem. Perfect for couples, families, photographers, birdwatchers, and nature lovers seeking a peaceful outdoor experience.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgSightseeing, IMAGES.pkgVarkala, IMAGES.about1, IMAGES.about2],
    features: [{"icon": "camera", "label": "Local Spots"}, {"icon": "waves", "label": "Coastal Cliffs"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "car", "label": "Private Transfers"}, {"icon": "compass", "label": "Guided Tours"}],
    whyChoose: [{"icon": "camera", "title": "Curated Local Landmarks"}, {"icon": "car", "title": "Comfortable Private Pickup"}, {"icon": "sun", "title": "Flexible Morning & Evening Slots"}],
    highlights: ["Sunrise Mangrove Kayaking", "Guided Kayaking Adventure", "Explore Hidden Waterways", "Beautiful Sunrise Views", "Excellent Birdwatching"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Breakfast", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "Morning", "title": "Pickup & Departure", "description": "Pickup from Aaditri Villa Inn in Varkala for your Mangrove Forest Sunrise Kayaking from Varkala."}, {"timeOrDay": "Midday", "title": "Guided Exploration", "description": "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests."}, {"timeOrDay": "Return", "title": "Drop-off at Homestay", "description": "Comfortable return transfer back to Aaditri Villa Inn."}],
  },
  {
    id: "varkala-sightseeing--mangrove-forest-sunset-kayaking-varkala",
    slug: "mangrove-forest-sunset-kayaking-varkala",
    categoryId: "varkala-sightseeing",
    title: "Mangrove Forest Sunset Kayaking from Varkala",
    subtitle: "Paddle into a Breathtaking Kerala Sunset",
    duration: "3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience.",
    aboutHeading: "Mangrove Forest Sunset Kayaking",
    overview: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience. After a safety briefing, paddle through calm backwaters surrounded by lush greenery while enjoying breathtaking sunset views, peaceful waterways, local wildlife and excellent photography opportunities. End your day with one of the most relaxing and romantic experiences near Varkala. Paddle through peaceful mangrove waterways during sunset as the sky transforms into beautiful shades of orange, pink and gold. Led by experienced local guides, this beginner-friendly kayaking adventure combines nature, wildlife, photography and unforgettable scenery. Enjoy calm waters, spectacular sunset reflections and discover Kerala's fascinating mangrove ecosystem while creating lasting memories.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgSightseeing, IMAGES.pkgVarkala, IMAGES.about1, IMAGES.about2],
    features: [{"icon": "camera", "label": "Local Spots"}, {"icon": "waves", "label": "Coastal Cliffs"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "car", "label": "Private Transfers"}, {"icon": "compass", "label": "Guided Tours"}],
    whyChoose: [{"icon": "camera", "title": "Curated Local Landmarks"}, {"icon": "car", "title": "Comfortable Private Pickup"}, {"icon": "sun", "title": "Flexible Morning & Evening Slots"}],
    highlights: ["Sunset kayaking through peaceful mangrove forests", "Guided kayaking with experienced local instructors", "Explore hidden backwater canals", "Spectacular golden-hour scenery", "Beautiful reflections on calm waters"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Meals & refreshments", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "03:30 PM", "title": "Pickup from Varkala", "description": "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. Relax during a comfortable drive through Kerala's scenic countryside towards the beautiful mangrove forests."}, {"timeOrDay": "04:00 PM", "title": "Arrival & Safety Briefing", "description": "Meet your experienced kayaking guide for a short safety briefing and introduction to basic paddling techniques. Receive your kayak, paddle and life jacket before beginning the adventure."}, {"timeOrDay": "04:15 PM", "title": "Sunset Kayaking Experience", "description": "Launch your kayak and paddle through peaceful mangrove waterways as the afternoon light slowly transforms into Kerala's spectacular golden hour. Explore hidden canals surrounded by lush mangrove forests while your guide explains the local ecosystem and helps you spot birds, butterflies, crabs and other wildlife."}, {"timeOrDay": "05:45 PM", "title": "Golden Hour Photography Stop", "description": "Pause at one of the most scenic locations in the backwaters to admire the breathtaking sunset. Capture stunning photographs as the colourful sky reflects beautifully across the calm waterways."}, {"timeOrDay": "06:00 PM", "title": "Continue Kayaking", "description": "Continue your leisurely paddle through the peaceful mangrove forest while enjoying the cool evening breeze, tranquil surroundings and unforgettable sunset atmosphere before returning to the jetty."}, {"timeOrDay": "06:30 PM", "title": "Return to Varkala", "description": "After completing your kayaking adventure, relax during the drive back to Aaditri Villa Inn or your accommodation with unforgettable memories of Kerala's magical sunset backwaters."}],
  },
  {
    id: "varkala-sightseeing--varkala-temple-ashram-tour",
    slug: "varkala-temple-ashram-tour",
    categoryId: "varkala-sightseeing",
    title: "Varkala Temple & Sivagiri Ashram Tour",
    subtitle: "Spiritual Heritage, Culture & Local Exploration",
    duration: "3-4 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala, Kerala, India",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Varkala Temple & Sivagiri Ashram Tour",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. The first stop is the Janardhanaswamy Temple, an ancient temple believed to be over 2,000 years old and one of Kerala\u2019s important Vaishnavite pilgrimage sites. Admire its traditional Kerala-style architecture, peaceful surroundings, and spiritual atmosphere while learning about its fascinating history and religious significance. The tour then continues to Sivagiri Ashram, the final resting place of Sree Narayana Guru, one of India\u2019s greatest spiritual leaders and social reformers. Walk through the serene ashram complex, visit the Guru\u2019s Samadhi, explore the museum, and learn about his timeless message of equality, education, and social harmony. After visiting Sivagiri Ashram, guests can choose how they would like to continue:",
    image: IMAGES.pkgSightseeing,
    gallery: [IMAGES.pkgSightseeing, IMAGES.pkgVarkala, IMAGES.about1, IMAGES.about2],
    features: [{"icon": "camera", "label": "Local Spots"}, {"icon": "waves", "label": "Coastal Cliffs"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "car", "label": "Private Transfers"}, {"icon": "compass", "label": "Guided Tours"}],
    whyChoose: [{"icon": "camera", "title": "Curated Local Landmarks"}, {"icon": "car", "title": "Comfortable Private Pickup"}, {"icon": "sun", "title": "Flexible Morning & Evening Slots"}],
    highlights: ["Visit the historic Janardhanaswamy Temple", "Explore the peaceful Sivagiri Ashram", "Learn about the life and teachings of Sree Narayana Guru", "Experience Kerala's spiritual traditions", "Beautiful traditional temple architecture"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Experienced local driver", "Flexible sightseeing itinerary", "Drinking water"],
    exclusions: ["Temple donations", "Museum or special entry fees (if applicable)", "Personal expenses", "Meals and refreshments"],
    itinerary: [{"timeOrDay": "09:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your hotel"}, {"timeOrDay": "10:00 AM", "title": "Temple Visit", "description": "Visit Janardhanaswamy Temple"}, {"timeOrDay": "10:30 AM", "title": "Drive", "description": "Drive to Sivagiri Ashram"}, {"timeOrDay": "10:45 AM - 11:30 AM", "title": "Ashram Exploration", "description": "Explore the Ashram, museum, and meditation areas"}, {"timeOrDay": "12:00 PM", "title": "Return", "description": "Return to Varkala"}, {"timeOrDay": "03:30 PM", "title": "Pickup", "description": "Pickup from your accommodation"}],
  },
  {
    id: "varkala-packages--varkala-1-night-2-days-package-with-stay-sightseeing",
    slug: "varkala-1-night-2-days-package-with-stay-sightseeing",
    categoryId: "varkala-packages",
    title: "Varkala 1 Night 2 Days Package with Stay & Sightseeing",
    subtitle: "Choose Stay Options: Aaditri Villa Inn \u2013 Varkala",
    duration: "1 Night / 2 Days",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala Cliff, Kerala",
    shortDescription: "Choose Stay Options: Aaditri Villa Inn \u2013 Varkala",
    aboutHeading: "Varkala 1 Night 2 Days Package with Stay & Sightseeing",
    overview: "Looking for a short Varkala holiday or weekend getaway? Our 1 Night / 2 Days Varkala package is designed for travellers who want to experience the highlights of Varkala without rushing. Stay at Aaditri Villa Inn and explore Varkala Cliff, Black Sand Beach, Kappil Beach and Lake, mangrove waterways and nearby cultural attractions. Start your Varkala trip with a convenient arrival and luggage drop, followed by local sightseeing and optional activities. Enjoy kayaking through peaceful mangrove waterways, discover Kappil Beach and Lake, and spend your evening at Varkala Cliff enjoying the sunset, caf\u00e9s, restaurants and local shopping. On the second day, enjoy breakfast before exploring attractions such as Janardhana Swamy Temple and Jatayu Earth Center. The itinerary can be customised according to your interests, available time and transportation requirements.",
    image: IMAGES.pkgVarkala,
    gallery: [IMAGES.pkgVarkala, IMAGES.hero1, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Cliff Views"}, {"icon": "palmtree", "label": "Beaches"}, {"icon": "utensils", "label": "Caf\u00e9s & Dining"}, {"icon": "sparkles", "label": "Relax & Unwind"}, {"icon": "camera", "label": "Local Exploration"}],
    whyChoose: [{"icon": "palmtree", "title": "Scenic Cliff & Beach Views"}, {"icon": "coffee", "title": "Vibrant Caf\u00e9s & Local Culture"}, {"icon": "leaf", "title": "A Perfect Short Getaway"}],
    highlights: ["Choose between comfortable rooms at Aaditri Villa Inn", "Luggage drop and early arrival support", "Walkable distance to Black Sand Beach & Cliff", "Near famous cliff-top restaurants, cafes & local markets", "Flexible Stay options from Aaditri Villa Inn"],
    inclusions: ["1 Night accommodation at selected Aaditri Villa Inn property", "Luggage drop-off assistance", "Villa Wi-Fi access & clean linens", "Local sightseeing tips & coordination support", "FirsT day Lunch", "Second Day Breakfast"],
    exclusions: ["Sightseeing entry tickets", "Local transfers and transportation", "Lunch & Dinner meals", "Personal expenses & shopping", "First day Breakfast"],
    itinerary: [{"timeOrDay": "Day 1 - 12:00 PM", "title": "Arrival & Check-in", "description": "Arrive at your selected Aaditri Villa Inn property, complete check-in, or drop your luggage and relax. Early luggage drop is available for guests arriving before check-in time."}, {"timeOrDay": "Day 1 - 12:30 PM", "title": "Lunch", "description": "Enjoy a relaxed lunch at a nearby local restaurant or caf\u00e9. Guests can explore Varkala\u2019s local cuisine and choose from a variety of restaurants near the property."}, {"timeOrDay": "Day 1 - 02:00 PM", "title": "Elephant Farm", "description": "Visit a local elephant farm and enjoy an opportunity to see and learn about these magnificent animals. Optional elephant interaction experiences can be arranged separately, subject to availability."}, {"timeOrDay": "Day 1 - 03:00 PM", "title": "Mangrove Forest", "description": "Explore the peaceful mangrove waterways on a guided kayaking experience. Enjoy the natural surroundings, local birdlife and beautiful backwater scenery. Kayaking is subject to weather and operating conditions."}, {"timeOrDay": "Day 1 - 05:30 PM", "title": "Kappil Beach", "description": "Visit the beautiful Kappil Beach and Lake area, where the backwaters meet the Arabian Sea. Enjoy a relaxing walk, scenic views and time for photographs before returning to Varkala."}, {"timeOrDay": "Day 1 - 06:30 PM", "title": "Drop At your Stay", "description": "Back to your stay and fresh up"}],
  },
  {
    id: "varkala-packages--mangrove-forest-sunset-kayaking-varkala",
    slug: "mangrove-forest-sunset-kayaking-varkala",
    categoryId: "varkala-packages",
    title: "Mangrove Forest Sunset Kayaking from Varkala",
    subtitle: "Paddle into a Breathtaking Kerala Sunset",
    duration: "3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience.",
    aboutHeading: "Mangrove Forest Sunset Kayaking",
    overview: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience. After a safety briefing, paddle through calm backwaters surrounded by lush greenery while enjoying breathtaking sunset views, peaceful waterways, local wildlife and excellent photography opportunities. End your day with one of the most relaxing and romantic experiences near Varkala. Paddle through peaceful mangrove waterways during sunset as the sky transforms into beautiful shades of orange, pink and gold. Led by experienced local guides, this beginner-friendly kayaking adventure combines nature, wildlife, photography and unforgettable scenery. Enjoy calm waters, spectacular sunset reflections and discover Kerala's fascinating mangrove ecosystem while creating lasting memories.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgVarkala, IMAGES.hero1, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Cliff Views"}, {"icon": "palmtree", "label": "Beaches"}, {"icon": "utensils", "label": "Caf\u00e9s & Dining"}, {"icon": "sparkles", "label": "Relax & Unwind"}, {"icon": "camera", "label": "Local Exploration"}],
    whyChoose: [{"icon": "palmtree", "title": "Scenic Cliff & Beach Views"}, {"icon": "coffee", "title": "Vibrant Caf\u00e9s & Local Culture"}, {"icon": "leaf", "title": "A Perfect Short Getaway"}],
    highlights: ["Sunset kayaking through peaceful mangrove forests", "Guided kayaking with experienced local instructors", "Explore hidden backwater canals", "Spectacular golden-hour scenery", "Beautiful reflections on calm waters"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Meals & refreshments", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "03:30 PM", "title": "Pickup from Varkala", "description": "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. Relax during a comfortable drive through Kerala's scenic countryside towards the beautiful mangrove forests."}, {"timeOrDay": "04:00 PM", "title": "Arrival & Safety Briefing", "description": "Meet your experienced kayaking guide for a short safety briefing and introduction to basic paddling techniques. Receive your kayak, paddle and life jacket before beginning the adventure."}, {"timeOrDay": "04:15 PM", "title": "Sunset Kayaking Experience", "description": "Launch your kayak and paddle through peaceful mangrove waterways as the afternoon light slowly transforms into Kerala's spectacular golden hour. Explore hidden canals surrounded by lush mangrove forests while your guide explains the local ecosystem and helps you spot birds, butterflies, crabs and other wildlife."}, {"timeOrDay": "05:45 PM", "title": "Golden Hour Photography Stop", "description": "Pause at one of the most scenic locations in the backwaters to admire the breathtaking sunset. Capture stunning photographs as the colourful sky reflects beautifully across the calm waterways."}, {"timeOrDay": "06:00 PM", "title": "Continue Kayaking", "description": "Continue your leisurely paddle through the peaceful mangrove forest while enjoying the cool evening breeze, tranquil surroundings and unforgettable sunset atmosphere before returning to the jetty."}, {"timeOrDay": "06:30 PM", "title": "Return to Varkala", "description": "After completing your kayaking adventure, relax during the drive back to Aaditri Villa Inn or your accommodation with unforgettable memories of Kerala's magical sunset backwaters."}],
  },
  {
    id: "varkala-packages--thekkady-tour-package-2-nights-3-days",
    slug: "thekkady-tour-package-2-nights-3-days",
    categoryId: "varkala-packages",
    title: "Thekkady Tour Package \u2013 2 Nights / 3 Days",
    subtitle: "Discover Kerala\u2019s Spice Hills, Wildlife and Culture",
    duration: "2 Nights / 3 Days",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala, Thekkady and Kumily, Kerala, India",
    shortDescription: "Discover Kerala\u2019s Spice Hills, Wildlife and Culture",
    aboutHeading: "Thekkady Tour Package \u2013 2 Nights / 3 Days",
    overview: "Duration: 2 Nights / 3 DaysStarting Point: Aaditri Villa Inn, Varkala, KeralaDestination: Thekkady and KumilyTour Type: Private tourDay 1: Travel from Varkala to Thekkady, hotel check-in and evening walk through Kumily.Day 2: Optional early-morning Periyar Lake boating, breakfast, optional Elephant Junction experience, Murikkady spice plantations, Chellarkovil Viewpoint and Kumily market.Day 3: Breakfast, checkout and return journey to Varkala.Travel Time: Approximately 5\u20137 hours each way, depending on traffic and stops.Booking: Contact Varkala Holidays for a customised quotation based on group size, vehicle, accommodation and selected activities. Discover the beauty of Kerala\u2019s Western Ghats with the Thekkady Tour Package from Varkala, organised by Varkala Holidays. This 2-night, 3-day private tour combines scenic road travel, nature, spice plantations, local shopping and Kerala\u2019s traditional performing arts. Visit the famous Periyar Lake area, explore the spice-growing region around Murikkady, enjoy views from Chellarkovil Viewpoint and stroll through the lively streets and markets of Kumily. Optional experiences include Periyar Lake boating, Elephant Junction activities, Kathakali and Kalaripayattu performances, subject to availability.",
    image: IMAGES.pkgVarkala,
    gallery: [IMAGES.pkgVarkala, IMAGES.hero1, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Cliff Views"}, {"icon": "palmtree", "label": "Beaches"}, {"icon": "utensils", "label": "Caf\u00e9s & Dining"}, {"icon": "sparkles", "label": "Relax & Unwind"}, {"icon": "camera", "label": "Local Exploration"}],
    whyChoose: [{"icon": "palmtree", "title": "Scenic Cliff & Beach Views"}, {"icon": "coffee", "title": "Vibrant Caf\u00e9s & Local Culture"}, {"icon": "leaf", "title": "A Perfect Short Getaway"}],
    highlights: ["Periyar Lake Boating", "Thekkady Spice Plantations", "Chellarkovil Viewpoint", "Kumily Spice Market", "Kathakali & Kalaripayattu Shows"],
    inclusions: ["Private vehicle for pickup from Varkala and return journey", "Local sightseeing transportation as per the itinerary", "Driver allowance and vehicle charges, as confirmed in the quotation"],
    exclusions: ["Hotel accommodation, unless included in the quotation", "Periyar Lake boating tickets", "Meals and refreshments", "Elephant Junction activities and charges", "Kathakali or Kalaripayattu performance tickets"],
    itinerary: [{"timeOrDay": "10:00 AM", "title": "Departure from Varkala", "description": "Depart from Aaditri Villa Inn, Varkala, after breakfast and travel towards Thekkady."}, {"timeOrDay": "12:30 PM", "title": "Lunch Break", "description": "Stop for lunch at a suitable restaurant along the route. Lunch is at guests\u2019 expense."}, {"timeOrDay": "3:30 PM", "title": "Arrival & Hotel Check-in", "description": "Arrive in Thekkady or Kumily, depending on traffic. Check in to the hotel and relax."}, {"timeOrDay": "5:00 PM", "title": "Kumily Street Walk", "description": "Enjoy a relaxed walk through Kumily town, browse local shops and discover the local atmosphere."}, {"timeOrDay": "6:00 PM", "title": "Optional Cultural Show", "description": "Watch a Kathakali performance or Kalaripayattu martial arts show, subject to the local schedule and ticket availability."}],
  },
  {
    id: "varkala-packages--thekkady-tour-package-from-varkala-1-night-2-days",
    slug: "thekkady-tour-package-from-varkala-1-night-2-days",
    categoryId: "varkala-packages",
    title: "Thekkady Tour Package from Varkala \u2013 1 Night / 2 Days",
    subtitle: "Discover Kerala's Tea Plantations, Spice Gardens and Periyar Lake",
    duration: "1 Night / 2 Days",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Thekkady, Kumily and Vandiperiyar, Idukki, Kerala, India",
    shortDescription: "Discover Kerala's Tea Plantations, Spice Gardens and Periyar Lake",
    aboutHeading: "Thekkady Tour Package",
    overview: "Explore Thekkady from Varkala on a 1 Night / 2 Days private tour featuring Connemara Tea Factory, Abraham's Spice Garden, Elephant Junction and scenic Periyar Lake boating. Private transportation and hotel options are available on request. Experience the natural beauty of Kerala with our Thekkady Tour Package from Varkala. This 1 Night / 2 Days getaway begins at Aaditri Villa Inn, Varkala, and takes you towards the green hills of Idukki and the famous Periyar region. Discover the tea-growing heritage of Vandiperiyar with a visit to Connemara Tea Factory, subject to factory access and operating arrangements. Explore Abraham's Spice Garden to learn about Kerala's aromatic spices, including cardamom, pepper, cinnamon and cloves. Add an optional visit to Elephant Junction for activities offered by the operator on your travel date.",
    image: IMAGES.pkgVarkala,
    gallery: [IMAGES.pkgVarkala, IMAGES.hero1, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Cliff Views"}, {"icon": "palmtree", "label": "Beaches"}, {"icon": "utensils", "label": "Caf\u00e9s & Dining"}, {"icon": "sparkles", "label": "Relax & Unwind"}, {"icon": "camera", "label": "Local Exploration"}],
    whyChoose: [{"icon": "palmtree", "title": "Scenic Cliff & Beach Views"}, {"icon": "coffee", "title": "Vibrant Caf\u00e9s & Local Culture"}, {"icon": "leaf", "title": "A Perfect Short Getaway"}],
    highlights: ["Connemara Tea Factory \u2013 Explore the region's tea heritage, subject to factory access.", "Abraham's Spice Garden \u2013 Discover Kerala's aromatic spice plantations.", "Elephant Junction \u2013 Optional experience subject to operator availability.", "Periyar Lake \u2013 Scenic boating subject to ticket availability.", "Private Transportation \u2013 Vehicle options for different group sizes."],
    inclusions: ["Private vehicle transportation from Aaditri Villa Inn, Varkala to Thekkady and return", "Dedicated driver, fuel, toll taxes, and parking fees for the scheduled route", "Sightseeing coordination as outlined in the agreed itinerary"],
    exclusions: ["Meals, snacks, and beverages unless explicitly included in quotation", "Entry fees for Connemara Tea Factory and Abraham's Spice Garden", "Periyar Lake boating tickets and Periyar Tiger Reserve entrance charges", "Elephant Junction optional activities and guide charges", "Kathakali or Kalaripayattu cultural performance tickets"],
    itinerary: [{"timeOrDay": "05:30 AM", "title": "Departure from Aaditri Villa Inn, Varkala", "description": "Begin the journey with pickup from Aaditri Villa Inn, Varkala, in the selected private vehicle. Travel towards Thekkady through Kerala's scenic countryside, with a breakfast stop en route."}, {"timeOrDay": "11:30 AM", "title": "Connemara Tea Factory, Vandiperiyar", "description": "Discover the tea-growing heritage of the region and learn about tea processing. Factory access, guided tours and demonstrations are subject to the factory's operating arrangements and prior confirmation."}, {"timeOrDay": "01:30 PM", "title": "Lunch & Hotel Check-in", "description": "Proceed towards Thekkady/Kumily for lunch and check-in at the selected hotel, subject to the property's check-in time and availability."}, {"timeOrDay": "03:00 PM", "title": "Elephant Junction (Optional)", "description": "Offer this as an optional visit. Activities, availability and charges depend on the operator's current offerings. Do not guarantee a specific elephant interaction or activity."}, {"timeOrDay": "05:30 PM", "title": "Optional Cultural Performance", "description": "Guests may choose a Kathakali performance or Kalaripayattu martial arts show if a suitable performance is available. Tickets are additional unless included."}],
  },
  {
    id: "varkala-packages--varkala-2-nights-3-days-experience",
    slug: "varkala-2-nights-3-days-experience",
    categoryId: "varkala-packages",
    title: "Varkala 2 Nights / 3 Days Experience",
    subtitle: "The Ultimate Stay & Excursions Combo Package",
    duration: "2 Nights / 3 Days",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Aaditri Villa Inn & Varkala, Kerala",
    shortDescription: "The Ultimate Stay & Excursions Combo Package",
    aboutHeading: "Varkala 2 Nights / 3 Days Experience",
    overview: "Perfect for couples, small groups, or solo travelers looking to experience the best attractions near Varkala Cliff and backwaters in a single, well-coordinated package. Includes private car transfers for Jatayu and kayaking. Immerse yourself in the authentic coastal charm of South India with our Varkala 2 Nights / 3 Days Experience. Base yourself at the relaxing Aaditri Villa Inn and explore the region's best highlights with all coordinates fully managed. From the towering mythical Jatayu Earth Center sculpture to the tranquil, misty canals of Mangrove Village during a magical sunrise kayaking tour, this package offers a complete, hassle-free combination of quality stays and premium activities.",
    image: IMAGES.pkgVarkala,
    gallery: [IMAGES.pkgVarkala, IMAGES.hero1, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Cliff Views"}, {"icon": "palmtree", "label": "Beaches"}, {"icon": "utensils", "label": "Caf\u00e9s & Dining"}, {"icon": "sparkles", "label": "Relax & Unwind"}, {"icon": "camera", "label": "Local Exploration"}],
    whyChoose: [{"icon": "palmtree", "title": "Scenic Cliff & Beach Views"}, {"icon": "coffee", "title": "Vibrant Caf\u00e9s & Local Culture"}, {"icon": "leaf", "title": "A Perfect Short Getaway"}],
    highlights: ["2 Nights accommodation at Aaditri Villa Inn", "Varkala Sivagiri station pickup by auto-rickshaw", "Jatayu Earth's Center private car trip", "Sunrise Kayaking experience at Mangrove Village", "Visit Janardanaswamy Temple & Golden Island"],
    inclusions: ["2 Nights accommodation at Aaditri Villa Inn", "Varkala Sivagiri Railway Station pickup (Auto-rickshaw)", "Jatayu Earth\u2019s Center Trip (Private AC car transfer)", "Sunrise Kayaking Experience at Mangrove Village (Kayaks & private transfers)", "Welcome drink on arrival", "Daily breakfast"],
    exclusions: ["Flight / Train tickets", "Lunch & Dinner meals", "Entry tickets at Jatayu Earth's Center", "Elephant Farm visit charges (optional)", "Ayurvedic Massage / Spa charges (optional)"],
    itinerary: [{"timeOrDay": "Day 1 - 10:30 AM", "title": "Station Pickup & Check-in", "description": "Rickshaw pickup from Varkala Sivagiri Station to Homestay, check-in & welcome drink."}, {"timeOrDay": "Day 1 - 02:00 PM", "title": "Jatayu Earth's Center", "description": "Travel by private car to Chadayamangalam to explore the world's largest bird sculpture."}, {"timeOrDay": "Day 1 - 05:30 PM", "title": "Cliff Sunset", "description": "Walk to Varkala Cliff, watch sunset, relax at local cafes, dinner at cliff restaurant."}, {"timeOrDay": "Day 2 - 05:30 AM", "title": "Sunrise Mangrove Kayaking", "description": "Early taxi pickup to Mangrove Village for a guided sunrise kayaking session."}, {"timeOrDay": "Day 2 - 11:00 AM", "title": "Temple & Golden Island", "description": "Visit Janardanaswamy Temple and cruise backwaters of Golden Island."}, {"timeOrDay": "Day 3 - 09:00 AM", "title": "Breakfast & Optional tours", "description": "Daily breakfast at Homestay, optional visit to elephant farm."}],
  },
  {
    id: "day-trips--elephant-farm-mangrove-kayaking",
    slug: "elephant-farm-mangrove-kayaking",
    categoryId: "day-trips",
    title: "Kaveri Elephant Farm & Mangrove Forest Kayaking Tour from Varkala",
    subtitle: "An Unforgettable Wildlife and Nature Adventure",
    duration: "5.5 Hours",
    price: 3600,
    priceFormatted: "\u20b93,600",
    priceUnit: "Person",
    location: "Varkala Backwaters, Kerala",
    shortDescription: "Your adventure begins early in the morning with pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Kaveri Elephant Farm & Mangrove Forest Kayaking Tour",
    overview: "Your adventure begins early in the morning with pickup from Aaditri Villa Inn or your accommodation in Varkala. Travel to the beautiful mangrove forest, where your experienced guide will provide a safety briefing before beginning your kayaking journey. Paddle through narrow waterways surrounded by dense mangrove forests while enjoying the peaceful atmosphere, spotting native birds, and discovering one of Kerala's most fascinating ecosystems. After kayaking, continue to Kaveri Elephant Farm, where you'll have the opportunity to observe elephants up close, learn about their daily care, take memorable photographs, and enjoy a unique wildlife experience in a beautiful natural setting. Experience one of the most unique day trips from Varkala with our Kaveri Elephant Farm & Mangrove Forest Kayaking Tour. This carefully designed half-day adventure combines an exciting guided kayaking experience through Kerala's peaceful mangrove forests with an unforgettable visit to Kaveri Elephant Farm, where you'll meet and learn about these magnificent gentle giants. Perfect for couples, families, nature lovers, photographers, and adventure seekers, this tour offers the ideal combination of outdoor adventure, wildlife encounters, and authentic Kerala experiences. Paddle through tranquil backwaters surrounded by lush mangrove forests before spending quality time with elephants in a natural environment.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Guided Mangrove Forest Kayaking", "Visit Kaveri Elephant Farm", "Meet and interact with elephants", "Bird watching and wildlife photography", "Explore Kerala's unique mangrove ecosystem"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Guided kayaking experience", "Kayak, paddle, and life jacket", "Professional local guide", "Drinking water"],
    exclusions: ["Elephant activities (if charged separately)", "Entry fees (where applicable)", "Meals and refreshments", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "06:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala."}, {"timeOrDay": "07:00 AM - 09:00 AM", "title": "Kayaking", "description": "Guided kayaking experience & birdwatching in mangrove forest."}, {"timeOrDay": "09:15 AM", "title": "Tea Break", "description": "Tea or coffee break at a local village shop (optional)."}, {"timeOrDay": "09:45 AM - 11:15 AM", "title": "Elephant Farm", "description": "Visit Kaveri Elephant Farm, learn Care, take pictures."}, {"timeOrDay": "11:30 AM", "title": "Return", "description": "Begin return journey back to Varkala."}, {"timeOrDay": "12:00 PM", "title": "Drop-off", "description": "Drop-off at your accommodation."}],
  },
  {
    id: "day-trips--houseboat-cruises-from-varkala",
    slug: "houseboat-cruises-from-varkala",
    categoryId: "day-trips",
    title: "Houseboat Cruises from Varkala",
    subtitle: "Experience Kerala's Famous Backwaters in Alleppey & Kollam",
    duration: "11 Hours",
    price: 6500,
    priceFormatted: "\u20b96,500",
    priceUnit: "Person",
    location: "Alleppey or Kollam Backwaters, Kerala",
    shortDescription: "Experience Kerala's Famous Backwaters in Alleppey & Kollam",
    aboutHeading: "Houseboat Cruises",
    overview: "Aaditri Villa Inn offers carefully selected houseboat experiences from both Alleppey and Kollam, allowing you to choose the destination that best suits your travel style. Alleppey is best for first-time visitors, honeymoon couples, and classic canal cruising. Kollam is best for nature lovers, peaceful and less crowded cruises, bird watching, and exploring Ashtamudi Lake. Discover the timeless beauty of Kerala's backwaters with our Houseboat Cruises from Varkala. Whether you choose the vibrant canals of Alleppey (Alappuzha) or the peaceful waters of Kollam's Ashtamudi Lake, every cruise offers a unique opportunity to experience Kerala's breathtaking landscapes, traditional village life, delicious local cuisine, and world-famous houseboat hospitality. A Kerala houseboat cruise is more than a sightseeing trip\u2014it's a journey through tranquil waterways, lush coconut groves, paddy fields, fishing villages, and mangrove forests aboard a beautifully crafted traditional Kettuvallam. Relax on the sun deck, enjoy freshly prepared Kerala meals, and watch everyday life unfold along the banks as your houseboat glides through the backwaters.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Private or shared houseboat options available", "Choice of Alleppey or Kollam backwater networks", "Traditional Kerala meals prepared fresh onboard", "Cruise through coconut plantations and green paddy fields", "Observe local fishing villages and water canals"],
    inclusions: ["Hotel pickup and drop-off from Varkala", "Private transportation", "Houseboat cruise", "Welcome drink & traditional Kerala lunch", "Onboard crew & guide support", "Drinking water"],
    exclusions: ["Personal expenses", "Optional activities", "Additional beverages", "Tips and gratuities"],
    itinerary: [{"timeOrDay": "08:00 AM", "title": "Departure", "description": "Private AC pick up from Aaditri Villa Inn towards Alleppey or Kollam."}, {"timeOrDay": "10:30 AM", "title": "Boarding", "description": "Welcome drink and check-in onboard your private houseboat."}, {"timeOrDay": "11:00 AM - 01:00 PM", "title": "Morning Cruise", "description": "Glide past coconut groves, village shores, and watch local life."}, {"timeOrDay": "01:00 PM - 02:00 PM", "title": "Lunch", "description": "Onboard chef serves hot traditional Kerala lunch."}, {"timeOrDay": "02:00 PM - 04:00 PM", "title": "Afternoon Cruise", "description": "Explore deep backwater canals, birdwatching, and tea snacks."}, {"timeOrDay": "04:30 PM", "title": "Checkout", "description": "Check out from houseboat, meet your driver."}],
  },
  {
    id: "day-trips--jatayu-elephant-kayaking-tour",
    slug: "jatayu-elephant-kayaking-tour",
    categoryId: "day-trips",
    title: "Jatayu Earth Center, Kaveri Elephant Farm & Mangrove Kayaking Tour from Varkala",
    subtitle: "A Perfect Day of Adventure, Wildlife & Nature",
    duration: "10 Hours",
    price: 4999,
    priceFormatted: "\u20b94,999",
    priceUnit: "Person",
    location: "Kollam & Varkala, Kerala",
    shortDescription: "Instead of booking multiple tours on different days, this carefully planned itinerary lets you experience Kerala's most popular attractions in one seamless journey.",
    aboutHeading: "Jatayu Earth Center, Kaveri Elephant Farm & Mangrove Kayaking Tour",
    overview: "Instead of booking multiple tours on different days, this carefully planned itinerary lets you experience Kerala's most popular attractions in one seamless journey. From the legendary Jatayu Earth Center and the gentle giants at Kaveri Elephant Farm to the peaceful mangrove waterways and the stunning coastal scenery of Kappil Beach, this tour showcases the incredible diversity of South Kerala. Whether you're visiting Varkala for a short holiday or looking for an unforgettable day of exploration, this package delivers a perfect mix of culture, wildlife, adventure, and relaxation. Experience one of the most exciting day trips from Varkala with our Jatayu Earth Center, Kaveri Elephant Farm & Mangrove Kayaking Tour. This carefully designed full-day package combines Kerala's most iconic attractions into one unforgettable journey, featuring the world's largest bird sculpture, an authentic elephant experience, peaceful mangrove kayaking, and the scenic beauty of Kappil Beach. Ideal for families, couples, groups, and adventure lovers, this tour offers the perfect balance of culture, wildlife, nature, and outdoor adventure. From breathtaking hilltop views and thrilling cable car rides to tranquil backwaters and beautiful beaches, you'll experience the very best of South Kerala in a single day.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Visit the world-famous Jatayu Earth Center", "Scenic cable car ride (optional)", "Meet and interact with elephants at Kaveri Elephant Farm", "Guided Mangrove Forest Kayaking Experience", "Visit the beautiful Kappil Beach & Lake"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Professional local driver", "Guided mangrove kayaking", "Kayak and safety equipment", "Drinking water"],
    exclusions: ["Entry tickets", "Cable car tickets", "Elephant activities (if charged separately)", "Lunch and refreshments", "Personal expenses"],
    itinerary: [{"timeOrDay": "07:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala."}, {"timeOrDay": "08:30 AM - 11:00 AM", "title": "Jatayu Earth Center", "description": "Cable car ride, giant bird sculpture, panoramic views."}, {"timeOrDay": "11:30 AM - 12:30 PM", "title": "Kaveri Elephant Farm", "description": "Meet, feed and interact with elephants, photography."}, {"timeOrDay": "01:00 PM", "title": "Lunch", "description": "Lunch break at a local restaurant (optional)."}, {"timeOrDay": "02:00 PM - 03:30 PM", "title": "Mangrove Kayaking", "description": "Guided kayaking through peaceful mangrove waterways."}, {"timeOrDay": "03:45 PM - 04:30 PM", "title": "Kappil Beach & Lake", "description": "Visit Kappil Bridge, coastal views, lake sightseeing."}],
  },
  {
    id: "day-trips--kanyakumari-day-trip",
    slug: "kanyakumari-day-trip",
    categoryId: "day-trips",
    title: "Kanyakumari Day Trip from Varkala",
    subtitle: "Discover the Southernmost Tip of India",
    duration: "12 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Kanyakumari, Tamil Nadu, India",
    shortDescription: "Your journey begins with an early morning pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Kanyakumari Day Trip",
    overview: "Your journey begins with an early morning pickup from Aaditri Villa Inn or your accommodation in Varkala. Enjoy a scenic drive through Kerala and Tamil Nadu before arriving at Kanyakumari. Explore the famous Vivekananda Rock Memorial by ferry, admire the towering Thiruvalluvar Statue, visit the sacred Bhagavathy Amman Temple, and learn about India's history at the Gandhi Memorial. Stroll along the lively beachfront promenade, browse local handicraft shops, and enjoy stunning views of the coastline before returning comfortably to Varkala. Embark on an unforgettable Kanyakumari Day Trip from Varkala and explore one of India's most iconic destinations, where the Arabian Sea, Bay of Bengal, and Indian Ocean meet. Renowned for its spectacular sunrise and sunset views, historic landmarks, spiritual significance, and coastal beauty, Kanyakumari is one of the most popular day trips from Varkala.",
    image: IMAGES.pkgSightseeing,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Visit the southernmost point of mainland India", "Witness the meeting of three seas", "Ferry to Vivekananda Rock Memorial", "Thiruvalluvar Statue landmark", "Bhagavathy Amman Temple"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Experienced local driver", "Flexible sightseeing itinerary", "Drinking water"],
    exclusions: ["Ferry tickets", "Monument entry fees", "Meals and refreshments", "Personal expenses", "Guide services"],
    itinerary: [{"timeOrDay": "06:00 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala."}, {"timeOrDay": "08:30 AM", "title": "Arrival", "description": "Arrival at Kanyakumari."}, {"timeOrDay": "08:45 AM - 12:30 PM", "title": "Sightseeing", "description": "Visit Rock Memorial, Statue, temple, and Gandhi Memorial."}, {"timeOrDay": "12:30 PM", "title": "Lunch", "description": "Lunch at a local restaurant (optional)."}, {"timeOrDay": "01:30 PM", "title": "Shopping", "description": "Free time for souvenir shopping and beach strolls."}, {"timeOrDay": "03:30 PM", "title": "Return", "description": "Begin return journey back to Varkala."}],
  },
  {
    id: "day-trips--kappil-beach-lake-trip",
    slug: "kappil-beach-lake-trip",
    categoryId: "day-trips",
    title: "Kappil Beach & Lake Trip from Varkala",
    subtitle: "Discover the Perfect Meeting Point of Beach, Lake, and Backwaters",
    duration: "3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Kappil, Kerala, India",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Kappil Beach & Lake Trip",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. After a short scenic drive, you'll arrive at Kappil Beach, where you can enjoy stunning coastal views and relax away from the busy tourist areas. Continue to Kappil Bridge, one of the region's most photographed landmarks, offering spectacular views of the Arabian Sea on one side and the tranquil lake and backwaters on the other. Spend time walking along the beach, enjoying the peaceful surroundings, and capturing memorable photographs before returning to Varkala. Guests may also choose to combine this trip with nearby attractions such as Golden Island, Mangrove Forest Kayaking, or Varkala Cliff for a customized sightseeing experience. Experience one of the most scenic destinations near Varkala with our Kappil Beach & Lake Trip. Just a short drive from Aaditri Villa Inn, Kappil is a breathtaking location where the Arabian Sea, a tranquil freshwater lake, and Kerala's peaceful backwaters come together to create one of the most picturesque landscapes in South India. Known for its golden sandy beach, calm waters, scenic bridge, and spectacular sunsets, Kappil is the perfect getaway for couples, families, solo travellers, and photography enthusiasts. Whether you want to relax by the beach, enjoy panoramic views from Kappil Bridge, take a peaceful walk along the shoreline, or experience the beauty of Kerala's backwaters, this tour offers the perfect combination of nature and relaxation.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Visit the beautiful Kappil Beach", "Enjoy panoramic views from Kappil Bridge", "Explore the peaceful Kappil Lake", "Experience Kerala's scenic backwaters", "Relax on a less crowded beach"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned vehicle", "Experienced local driver", "Flexible sightseeing itinerary", "Drinking water"],
    exclusions: ["Meals and refreshments", "Optional boating activities", "Personal expenses", "Entry fees (if applicable)"],
    itinerary: [{"timeOrDay": "08:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your hotel"}, {"timeOrDay": "09:00 AM", "title": "Arrival", "description": "Arrival at Kappil Beach"}, {"timeOrDay": "09:15 AM", "title": "Beach Walk", "description": "Beach walk and sightseeing"}, {"timeOrDay": "10:00 AM", "title": "Kappil Bridge", "description": "Visit Kappil Bridge"}, {"timeOrDay": "10:30 AM", "title": "Explore Lake", "description": "Explore Kappil Lake and surrounding viewpoints"}, {"timeOrDay": "11:30 AM", "title": "Free Time", "description": "Free time for photography and relaxation"}],
  },
  {
    id: "day-trips--kollam-munroe-island-cruise",
    slug: "kollam-munroe-island-cruise",
    categoryId: "day-trips",
    title: "Kollam & Munroe Island Backwater Cruise from Varkala",
    subtitle: "Experience Kerala Like a Local",
    duration: "10 Hours",
    price: 3900,
    priceFormatted: "\u20b93,900",
    priceUnit: "Person",
    location: "Kollam & Munroe Island, Kerala",
    shortDescription: "This is far more than a sightseeing trip\u2014it's a chance to experience Kerala through the eyes of its local communities.",
    aboutHeading: "Kollam & Munroe Island Backwater Cruise",
    overview: "This is far more than a sightseeing trip\u2014it's a chance to experience Kerala through the eyes of its local communities. From historic landmarks and bustling spice markets to traditional transport and peaceful backwaters, every part of the journey has been carefully designed to showcase the region's authentic character. Whether you're admiring the views from Thangassery Lighthouse, enjoying a traditional vegetarian lunch, travelling by local train, or cruising through the serene canals of Munroe Island, you'll create memories that capture the true spirit of Kerala. Discover the authentic charm of Kerala on our Kollam & Munroe Island Backwater Cruise from Varkala. This carefully curated full-day excursion combines history, local culture, shopping, traditional cuisine, and a peaceful backwater cruise through one of Kerala's most beautiful hidden destinations. Unlike ordinary sightseeing tours, this experience allows you to travel like a local. Enjoy a scenic coastal drive, climb Kerala's famous Thangassery Lighthouse, shop for premium spices at a genuine wholesale market, savour authentic South Indian cuisine, travel by local train to Munroe Island, and cruise through tranquil backwaters aboard a traditional country boat.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Scenic coastal drive from Varkala to Kollam", "Visit the historic Thangassery Lighthouse", "Shop at Kollam's wholesale spice & cashew market", "Explore local handicraft and textile stores", "Traditional Kerala lunch at Guru Prasad Restaurant"],
    inclusions: ["Hotel pickup and drop-off", "Private transportation", "Local train ticket", "Traditional country boat cruise", "Auto-rickshaw transfers", "Drinking water"],
    exclusions: ["Lunch", "Lighthouse entry ticket", "Shopping expenses", "Personal expenses", "Tips and gratuities"],
    itinerary: [{"timeOrDay": "09:30 AM", "title": "Departure", "description": "Scenic coastal drive from Varkala to Kollam City."}, {"timeOrDay": "10:30 AM", "title": "Lighthouse", "description": "Climb Thangassery Lighthouse for 360-degree ocean views."}, {"timeOrDay": "11:30 AM", "title": "Spice Market", "description": "Visit the wholesale Cashew and Spice market in Kollam."}, {"timeOrDay": "01:30 PM", "title": "Lunch", "description": "Savor traditional Kerala vegetarian lunch at Guru Prasad."}, {"timeOrDay": "02:40 PM", "title": "Train Ride", "description": "Board local passenger train to Munroe Island."}, {"timeOrDay": "03:15 PM", "title": "Tuk-Tuk & Cruise", "description": "Rickshaw to jetty, board traditional country boat for 2 hours."}],
  },
  {
    id: "day-trips--mangrove-forest-sunrise-kayaking-varkala",
    slug: "mangrove-forest-sunrise-kayaking-varkala",
    categoryId: "day-trips",
    title: "Mangrove Forest Sunrise Kayaking from Varkala",
    subtitle: "Experience the Magic of Sunrise on Kerala's Peaceful Backwaters",
    duration: "3.5 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests.",
    aboutHeading: "Mangrove Forest Sunrise Kayaking",
    overview: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests. After a short safety briefing, paddle through calm backwaters as the rising sun transforms the landscape into a spectacular natural paradise. Discover hidden waterways, observe native wildlife, capture stunning sunrise photographs, and experience one of Kerala's most rewarding eco-adventures. Start your day with one of the most unforgettable nature experiences near Varkala. Paddle through tranquil mangrove waterways as the first rays of sunlight illuminate Kerala's peaceful backwaters. Led by experienced local guides, this beginner-friendly kayaking adventure offers calm waters, abundant birdlife, breathtaking sunrise photography, and an opportunity to discover Kerala's fascinating mangrove ecosystem. Perfect for couples, families, photographers, birdwatchers, and nature lovers seeking a peaceful outdoor experience.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Sunrise Mangrove Kayaking", "Guided Kayaking Adventure", "Explore Hidden Waterways", "Beautiful Sunrise Views", "Excellent Birdwatching"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Breakfast", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "Morning", "title": "Pickup & Departure", "description": "Pickup from Aaditri Villa Inn in Varkala for your Mangrove Forest Sunrise Kayaking from Varkala."}, {"timeOrDay": "Midday", "title": "Guided Exploration", "description": "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests."}, {"timeOrDay": "Return", "title": "Drop-off at Homestay", "description": "Comfortable return transfer back to Aaditri Villa Inn."}],
  },
  {
    id: "day-trips--mangrove-forest-sunset-kayaking-varkala",
    slug: "mangrove-forest-sunset-kayaking-varkala",
    categoryId: "day-trips",
    title: "Mangrove Forest Sunset Kayaking from Varkala",
    subtitle: "Paddle into a Breathtaking Kerala Sunset",
    duration: "3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience.",
    aboutHeading: "Mangrove Forest Sunset Kayaking",
    overview: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience. After a safety briefing, paddle through calm backwaters surrounded by lush greenery while enjoying breathtaking sunset views, peaceful waterways, local wildlife and excellent photography opportunities. End your day with one of the most relaxing and romantic experiences near Varkala. Paddle through peaceful mangrove waterways during sunset as the sky transforms into beautiful shades of orange, pink and gold. Led by experienced local guides, this beginner-friendly kayaking adventure combines nature, wildlife, photography and unforgettable scenery. Enjoy calm waters, spectacular sunset reflections and discover Kerala's fascinating mangrove ecosystem while creating lasting memories.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Sunset kayaking through peaceful mangrove forests", "Guided kayaking with experienced local instructors", "Explore hidden backwater canals", "Spectacular golden-hour scenery", "Beautiful reflections on calm waters"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Meals & refreshments", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "03:30 PM", "title": "Pickup from Varkala", "description": "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. Relax during a comfortable drive through Kerala's scenic countryside towards the beautiful mangrove forests."}, {"timeOrDay": "04:00 PM", "title": "Arrival & Safety Briefing", "description": "Meet your experienced kayaking guide for a short safety briefing and introduction to basic paddling techniques. Receive your kayak, paddle and life jacket before beginning the adventure."}, {"timeOrDay": "04:15 PM", "title": "Sunset Kayaking Experience", "description": "Launch your kayak and paddle through peaceful mangrove waterways as the afternoon light slowly transforms into Kerala's spectacular golden hour. Explore hidden canals surrounded by lush mangrove forests while your guide explains the local ecosystem and helps you spot birds, butterflies, crabs and other wildlife."}, {"timeOrDay": "05:45 PM", "title": "Golden Hour Photography Stop", "description": "Pause at one of the most scenic locations in the backwaters to admire the breathtaking sunset. Capture stunning photographs as the colourful sky reflects beautifully across the calm waterways."}, {"timeOrDay": "06:00 PM", "title": "Continue Kayaking", "description": "Continue your leisurely paddle through the peaceful mangrove forest while enjoying the cool evening breeze, tranquil surroundings and unforgettable sunset atmosphere before returning to the jetty."}, {"timeOrDay": "06:30 PM", "title": "Return to Varkala", "description": "After completing your kayaking adventure, relax during the drive back to Aaditri Villa Inn or your accommodation with unforgettable memories of Kerala's magical sunset backwaters."}],
  },
  {
    id: "day-trips--munroe-island-backwater-tour",
    slug: "munroe-island-backwater-tour",
    categoryId: "day-trips",
    title: "Munroe Island Backwater Tour from Varkala",
    subtitle: "Discover Kerala's Hidden Backwater Paradise",
    duration: "7 Hours",
    price: 2500,
    priceFormatted: "\u20b92,500",
    priceUnit: "Person",
    location: "Munroe Island, Kollam, Kerala",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala, followed by a scenic drive to Munroe Island.",
    aboutHeading: "Munroe Island Backwater Tour",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala, followed by a scenic drive to Munroe Island. Upon arrival, board a traditional country boat and begin your cruise through the island's peaceful network of canals. As you glide through the calm backwaters, you'll pass coconut plantations, fishing villages, mangrove forests, and traditional Kerala homes. Watch local fishermen at work, observe native birds, and experience the slow-paced lifestyle that makes Munroe Island one of Kerala's most charming destinations. After the boating experience, guests can enjoy a traditional Kerala lunch (optional) before exploring more of the island and returning comfortably to Varkala. Escape the crowds and experience the authentic beauty of Kerala with our Munroe Island Backwater Tour from Varkala. Located at the meeting point of Ashtamudi Lake and the Kallada River, Munroe Island is a peaceful cluster of eight small islands connected by canals, narrow waterways, and traditional village roads.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Traditional country boat cruise through Munroe Island", "Explore narrow canals and peaceful backwaters", "Experience authentic Kerala village life", "Beautiful coconut plantations and paddy fields", "Bird watching and wildlife spotting"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Traditional country boat cruise", "Experienced local boatman", "Drinking water"],
    exclusions: ["Boat tickets (if not included in your selected package)", "Lunch and refreshments", "Personal expenses", "Guide services (unless requested)"],
    itinerary: [{"timeOrDay": "08:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala."}, {"timeOrDay": "09:30 AM", "title": "Arrival", "description": "Arrival at Munroe Island backwater jetty."}, {"timeOrDay": "10:00 AM - 12:00 PM", "title": "Boat Cruise", "description": "Traditional country boat cruise through narrow canals."}, {"timeOrDay": "12:30 PM", "title": "Lunch", "description": "Enjoy optional traditional Kerala lunch."}, {"timeOrDay": "01:30 PM", "title": "Explore village", "description": "Explore the village, local markets, and scenic viewpoints."}, {"timeOrDay": "03:00 PM", "title": "Return", "description": "Begin return journey back to Varkala."}],
  },
  {
    id: "day-trips--neyyar-dam-trip",
    slug: "neyyar-dam-trip",
    categoryId: "day-trips",
    title: "Neyyar Dam Trip from Varkala",
    subtitle: "Discover the Natural Beauty of Kerala's Scenic Reservoir and Wildlife Sanctuary",
    duration: "9.5 Hours",
    price: 3400,
    priceFormatted: "\u20b93,400",
    priceUnit: "Person",
    location: "Neyyar Reservoir, Thiruvananthapuram, Kerala",
    shortDescription: "Discover the Natural Beauty of Kerala's Scenic Reservoir and Wildlife Sanctuary",
    aboutHeading: "Neyyar Dam Trip",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala before travelling through the picturesque countryside towards Neyyar Dam. Upon arrival, admire the impressive dam and enjoy spectacular views of the reservoir surrounded by lush green hills. Guests can take an optional boat ride across Neyyar Lake, visit the Lion Safari Park, explore the Crocodile Rehabilitation Centre, and enjoy leisurely walks through the scenic gardens and viewpoints. Escape into the tranquil landscapes of South Kerala with our Neyyar Dam Trip from Varkala. Nestled at the foothills of the majestic Western Ghats, Neyyar Dam is one of Kerala's most picturesque destinations, offering breathtaking reservoir views, lush forests, wildlife, boating, and peaceful surroundings.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Visit the beautiful Neyyar Dam and reservoir", "Scenic reservoir surrounded by the Western Ghats", "Boat ride on Neyyar Lake (optional)", "Lion Safari Park (optional)", "Crocodile Rehabilitation Centre"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Experienced local driver", "Flexible sightseeing itinerary", "Drinking water"],
    exclusions: ["Entry tickets", "Boat ride charges", "Lion Safari tickets", "Meals and refreshments", "Personal expenses"],
    itinerary: [{"timeOrDay": "08:00 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala."}, {"timeOrDay": "09:45 AM", "title": "Arrival", "description": "Arrival at Neyyar Dam and reservoir check-point."}, {"timeOrDay": "10:00 AM - 12:30 PM", "title": "Dam & Boating", "description": "Explore the dam, gardens, viewpoints, and optional lake boat ride."}, {"timeOrDay": "12:45 PM", "title": "Lunch", "description": "Lunch at a local restaurant (optional)."}, {"timeOrDay": "02:00 PM - 03:30 PM", "title": "Wildlife Park", "description": "Visit Lion Safari Park, Crocodile Rehabilitation Centre, and Deer Park."}, {"timeOrDay": "04:00 PM", "title": "Return", "description": "Begin return journey back to Varkala."}],
  },
  {
    id: "day-trips--ponmudi-hill-station-trip",
    slug: "ponmudi-hill-station-trip",
    categoryId: "day-trips",
    title: "Ponmudi Hill Station Trip from Varkala",
    subtitle: "Escape to Kerala's Scenic Hill Paradise",
    duration: "9 Hours",
    price: 3200,
    priceFormatted: "\u20b93,200",
    priceUnit: "Person",
    location: "Western Ghats, Thiruvananthapuram, Kerala",
    shortDescription: "Your adventure begins with a comfortable pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Ponmudi Hill Station Trip",
    overview: "Your adventure begins with a comfortable pickup from Aaditri Villa Inn or your accommodation in Varkala. Enjoy a scenic drive through villages, rubber plantations, forests, and winding mountain roads before reaching the beautiful hill station of Ponmudi. Spend the day exploring spectacular viewpoints, enjoying the cool mountain breeze, visiting Golden Valley, relaxing beside streams, and capturing stunning photographs of Kerala's highlands. Along the way, your driver will stop at popular viewpoints, waterfalls (season permitting), and local attractions, allowing plenty of time to experience the natural beauty of the region. Leave the coastline behind and journey into the misty Western Ghats with our Ponmudi Hill Station Trip from Varkala. Located approximately 60 km from Varkala, Ponmudi is one of Kerala's most beautiful hill stations, famous for its winding mountain roads, lush tea gardens, waterfalls, panoramic viewpoints, and cool climate.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Scenic drive through the Western Ghats", "Panoramic viewpoints", "Ponmudi Hill Station summit", "Golden Valley walk", "Tea gardens and mountain landscapes"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Experienced local driver", "Flexible sightseeing itinerary", "Drinking water"],
    exclusions: ["Entry tickets (if applicable)", "Meals and refreshments", "Personal expenses", "Guide services", "Optional activities"],
    itinerary: [{"timeOrDay": "08:00 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala."}, {"timeOrDay": "09:45 AM", "title": "Scenic Drive", "description": "Drive through Western Ghats with panoramic photo stops."}, {"timeOrDay": "10:30 AM", "title": "Arrival", "description": "Arrival at Ponmudi Hill Station."}, {"timeOrDay": "10:30 AM - 01:00 PM", "title": "Explore peak", "description": "Explore viewpoints, tea gardens, and misty walking trails."}, {"timeOrDay": "01:00 PM", "title": "Lunch", "description": "Lunch at a local hill restaurant (optional)."}, {"timeOrDay": "02:00 PM - 03:30 PM", "title": "Golden Valley", "description": "Visit Golden Valley and relax beside natural mountain streams."}],
  },
  {
    id: "day-trips--trivandrum-art-history-ancient-traditions-tour",
    slug: "trivandrum-art-history-ancient-traditions-tour",
    categoryId: "day-trips",
    title: "Trivandrum \u2013 Art, History & Ancient Traditions Tour",
    subtitle: "Discover Kerala's Cultural Capital in Comfort",
    duration: "Full Day",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Trivandrum",
    shortDescription: "Discover Kerala's Cultural Capital in Comfort",
    aboutHeading: "Trivandrum \u2013 Art, History & Ancient Traditions Tour",
    overview: "Travel from Varkala to Kerala's capital city and experience its rich heritage through famous landmarks including Lulu Mall, Sri Chitra Art Gallery, Napier Museum, Sree Padmanabhaswamy Temple and the historic Ganesha Temple. Enjoy authentic South Indian cuisine, traditional tea and comfortable private transportation throughout the journey. Discover the cultural heart of Kerala on this carefully curated full-day excursion from Varkala. Explore magnificent temples, world-class museums, vibrant shopping destinations and authentic local traditions while travelling comfortably in a private air-conditioned vehicle. From legendary temples and royal heritage to modern shopping and fine art, this experience showcases the very best of Trivandrum in one unforgettable day. Ideal for travellers interested in history, architecture, photography, spirituality and Kerala's rich cultural traditions.",
    image: IMAGES.pkgSightseeing,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Sightseeing", "Private Full-Day Excursion", "Lulu Mall Visit", "Authentic South Indian Lunch", "Sri Chitra Art Gallery"],
    inclusions: ["Water bottle", "Private air-conditioned transportation", "Hotel pickup and drop-off", "Experienced local driver", "Flexible sightseeing itinerary"],
    exclusions: ["Museum & gallery entry tickets", "Lunch & refreshments", "Temple offerings", "Shopping expenses", "Personal expenses"],
    itinerary: [{"timeOrDay": "09:30 AM", "title": "Departure from Varkala", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala. Travel comfortably in a private air-conditioned vehicle towards Trivandrum while enjoying Kerala's scenic countryside."}, {"timeOrDay": "10:30AM", "title": "Lulu Mall Visit", "description": "Explore Kerala's largest shopping mall with international brands, handicrafts, spices, tea, souvenirs, electronics and lifestyle stores."}, {"timeOrDay": "01:00PM", "title": "Traditional South Indian Lunch", "description": "Enjoy authentic Kerala cuisine at a popular local restaurant with delicious regional specialties."}, {"timeOrDay": "02:30PM", "title": "Sri Chitra Art Gallery & Napier Museum", "description": "Discover masterpieces by Raja Ravi Varma and explore Kerala's famous Napier Museum featuring historic artifacts, sculptures and remarkable architecture."}, {"timeOrDay": "04:30 PM", "title": "Sree Padmanabhaswamy Temple", "description": "Visit one of India's most revered temples and admire its magnificent Dravidian architecture while learning about its fascinating royal history and legendary treasures."}, {"timeOrDay": "05:00PM", "title": "Ganesha Temple Puja & Tea", "description": "Experience a traditional evening puja, participate in local customs if you wish, and enjoy a refreshing cup of authentic Indian tea."}],
  },
  {
    id: "day-trips--trivandrum-temple-tour-from-varkala",
    slug: "trivandrum-temple-tour-from-varkala",
    categoryId: "day-trips",
    title: "Trivandrum Temple Tour from Varkala",
    subtitle: "A Full-Day Spiritual Journey Through Kerala's Most Sacred Temples",
    duration: "Full Day",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Thiruvananthapuram (Trivandrum)",
    shortDescription: "Travel comfortably from Varkala to Kerala's most sacred temples with private transportation.",
    aboutHeading: "Trivandrum Temple Tour",
    overview: "Travel comfortably from Varkala to Kerala's most sacred temples with private transportation. Receive blessings at five important temples, experience authentic Hindu traditions, admire historic architecture, enjoy scenic coastal views and discover the rich spiritual heritage of Thiruvananthapuram through a carefully planned full-day pilgrimage. Experience the spiritual heart of Kerala on this carefully curated full-day temple tour from Varkala. Visit five of the most revered temples in and around Thiruvananthapuram, where ancient traditions, magnificent architecture and peaceful surroundings create an unforgettable pilgrimage. From the famous Pazhavangadi Ganapathy Temple to the world-renowned Sree Padmanabhaswamy Temple, the beautiful Aazhimala Shiva Temple and the remarkable Chenkal Maheswaram Shiva Parvathy Temple, this tour offers a meaningful blend of devotion, history, architecture and culture. Designed around temple opening hours, it ensures a relaxed and enriching spiritual experience.",
    image: IMAGES.pkgSightseeing,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgSightseeing, IMAGES.about2, IMAGES.pkgAdventure],
    features: [{"icon": "car", "label": "AC Transfers"}, {"icon": "compass", "label": "Scenic Routes"}, {"icon": "camera", "label": "Sightseeing"}, {"icon": "utensils", "label": "Local Cuisine"}, {"icon": "sparkles", "label": "Same-Day Return"}],
    whyChoose: [{"icon": "car", "title": "Private AC Door-to-Door Pickup"}, {"icon": "compass", "title": "Handpicked Kerala Day Routes"}, {"icon": "leaf", "title": "Stress-Free Evening Return"}],
    highlights: ["Visit five of Kerala's most sacred temples", "Sree Padmanabhaswamy Temple", "Pazhavangadi Ganapathy Temple", "Attukal Bhagavathy Temple", "Aazhimala Shiva Temple"],
    inclusions: ["Private AC transportation", "Hotel pickup & drop-off", "Experienced local driver", "Flexible sightseeing", "Drinking water"],
    exclusions: ["Temple offerings", "Breakfast & Lunch", "Entry charges (if applicable)", "Personal expenses", "Guide (optional)"],
    itinerary: [{"timeOrDay": "05:00 AM", "title": "Pickup from Varkala", "description": "Begin your spiritual journey with pickup from Aaditri Villa Inn or your accommodation in Varkala. Travel comfortably through Kerala's peaceful countryside towards Thiruvananthapuram."}, {"timeOrDay": "06:00 AM", "title": "Pazhavangadi Ganapathy Temple", "description": "Start your pilgrimage by seeking blessings from Lord Ganesha, the remover of obstacles. Experience the famous coconut-breaking ritual and admire this historic temple's traditional Kerala architecture."}, {"timeOrDay": "06:45 AM", "title": "Sree Padmanabhaswamy Temple", "description": "Visit one of India's holiest Vishnu temples, renowned for its magnificent Dravidian architecture, royal heritage and legendary treasure vaults. Traditional dress code is mandatory, and entry inside the sanctum is restricted to Hindus."}, {"timeOrDay": "07:45 AM", "title": "Attukal Bhagavathy Temple", "description": "Visit the famous 'Sabarimala of Women', dedicated to Goddess Kannaki. Experience the peaceful atmosphere of one of Kerala's most important Devi temples and learn about the internationally renowned Attukal Pongala festival."}, {"timeOrDay": "08:45 AM", "title": "Traditional Kerala Breakfast", "description": "Enjoy an optional traditional Kerala vegetarian breakfast at a local restaurant before continuing your temple pilgrimage."}, {"timeOrDay": "10:15 AM", "title": "Aazhimala Shiva Temple", "description": "Visit the spectacular oceanfront Shiva Temple featuring the magnificent Gangadhareshwara Shiva statue overlooking the Arabian Sea. Spend time admiring the breathtaking coastal scenery and peaceful surroundings."}],
  },
  {
    id: "backwater-experiences--golden-island-canoe-boating",
    slug: "golden-island-canoe-boating",
    categoryId: "backwater-experiences",
    title: "Golden Island Canoe Boating Experience from Varkala",
    subtitle: "Explore Kerala's Hidden Island by Traditional Canoe",
    duration: "2-3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Golden Island, Varkala, Kerala, India",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala.",
    aboutHeading: "Golden Island Canoe Boating Experience",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. After a short scenic drive, you'll arrive at Golden Island, where your experienced local boatman welcomes you aboard a traditional canoe. As you gently paddle through the calm backwaters, you'll pass coconut groves, small fishing villages, lush greenery, and quiet waterways rarely visited by large tourist groups. Along the way, enjoy spectacular views, observe local wildlife, and experience the relaxed rhythm of village life that has remained unchanged for generations. Take your time to enjoy the peaceful surroundings, capture stunning photographs, and immerse yourself in one of Kerala's most authentic backwater destinations before returning comfortably to Varkala. Escape the crowds and discover one of Varkala's best-kept secrets with our Golden Island Canoe Boating Experience. Nestled amidst Kerala's peaceful backwaters, Golden Island is a hidden paradise surrounded by lush coconut groves, mangrove forests, and tranquil waterways. This relaxing canoe journey offers a unique opportunity to experience the authentic beauty of Kerala while gliding through calm canals in a traditional country canoe. Located just a short drive from Varkala, Golden Island is the perfect destination for nature lovers, couples, families, bird watchers, and photographers seeking a peaceful escape. As you cruise through narrow backwater channels, you'll witness traditional village life, spot native birds, admire tropical vegetation, and enjoy the unspoiled beauty of Kerala's countryside.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgAdventure, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Calm Canals"}, {"icon": "palmtree", "label": "Coconut Groves"}, {"icon": "camera", "label": "Birdwatching"}, {"icon": "utensils", "label": "Kerala Meals"}, {"icon": "sun", "label": "Golden Hour"}],
    whyChoose: [{"icon": "waves", "title": "Peaceful Palm-Lined Waterways"}, {"icon": "camera", "title": "Village Life & Birdwatching"}, {"icon": "leaf", "title": "Authentic Local Boatmen"}],
    highlights: ["Traditional country canoe boating", "Explore the peaceful Golden Island backwaters", "Cruise through scenic canals and coconut plantations", "Experience authentic Kerala village life", "Bird watching and nature photography"],
    inclusions: ["Hotel pickup and drop-off", "Private transportation", "Traditional canoe boating", "Experienced local boatman", "Drinking water"],
    exclusions: ["Meals and refreshments", "Personal expenses", "Optional activities", "Travel insurance"],
    itinerary: [{"timeOrDay": "09:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your hotel"}, {"timeOrDay": "10:00 AM", "title": "Arrival", "description": "Arrival at Golden Island"}, {"timeOrDay": "10:15 AM", "title": "Canoe Ride", "description": "Traditional canoe boating experience"}, {"timeOrDay": "10:45 AM", "title": "Free Time", "description": "Free time for photography and relaxation"}, {"timeOrDay": "11:30 AM", "title": "Return", "description": "Return journey to Varkala"}, {"timeOrDay": "12:00 PM", "title": "Drop-off", "description": "Drop-off at your accommodation"}],
  },
  {
    id: "backwater-experiences--houseboat-cruises-from-varkala",
    slug: "houseboat-cruises-from-varkala",
    categoryId: "backwater-experiences",
    title: "Houseboat Cruises from Varkala",
    subtitle: "Experience Kerala's Famous Backwaters in Alleppey & Kollam",
    duration: "11 Hours",
    price: 6500,
    priceFormatted: "\u20b96,500",
    priceUnit: "Person",
    location: "Alleppey or Kollam Backwaters, Kerala",
    shortDescription: "Experience Kerala's Famous Backwaters in Alleppey & Kollam",
    aboutHeading: "Houseboat Cruises",
    overview: "Aaditri Villa Inn offers carefully selected houseboat experiences from both Alleppey and Kollam, allowing you to choose the destination that best suits your travel style. Alleppey is best for first-time visitors, honeymoon couples, and classic canal cruising. Kollam is best for nature lovers, peaceful and less crowded cruises, bird watching, and exploring Ashtamudi Lake. Discover the timeless beauty of Kerala's backwaters with our Houseboat Cruises from Varkala. Whether you choose the vibrant canals of Alleppey (Alappuzha) or the peaceful waters of Kollam's Ashtamudi Lake, every cruise offers a unique opportunity to experience Kerala's breathtaking landscapes, traditional village life, delicious local cuisine, and world-famous houseboat hospitality. A Kerala houseboat cruise is more than a sightseeing trip\u2014it's a journey through tranquil waterways, lush coconut groves, paddy fields, fishing villages, and mangrove forests aboard a beautifully crafted traditional Kettuvallam. Relax on the sun deck, enjoy freshly prepared Kerala meals, and watch everyday life unfold along the banks as your houseboat glides through the backwaters.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgAdventure, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Calm Canals"}, {"icon": "palmtree", "label": "Coconut Groves"}, {"icon": "camera", "label": "Birdwatching"}, {"icon": "utensils", "label": "Kerala Meals"}, {"icon": "sun", "label": "Golden Hour"}],
    whyChoose: [{"icon": "waves", "title": "Peaceful Palm-Lined Waterways"}, {"icon": "camera", "title": "Village Life & Birdwatching"}, {"icon": "leaf", "title": "Authentic Local Boatmen"}],
    highlights: ["Private or shared houseboat options available", "Choice of Alleppey or Kollam backwater networks", "Traditional Kerala meals prepared fresh onboard", "Cruise through coconut plantations and green paddy fields", "Observe local fishing villages and water canals"],
    inclusions: ["Hotel pickup and drop-off from Varkala", "Private transportation", "Houseboat cruise", "Welcome drink & traditional Kerala lunch", "Onboard crew & guide support", "Drinking water"],
    exclusions: ["Personal expenses", "Optional activities", "Additional beverages", "Tips and gratuities"],
    itinerary: [{"timeOrDay": "08:00 AM", "title": "Departure", "description": "Private AC pick up from Aaditri Villa Inn towards Alleppey or Kollam."}, {"timeOrDay": "10:30 AM", "title": "Boarding", "description": "Welcome drink and check-in onboard your private houseboat."}, {"timeOrDay": "11:00 AM - 01:00 PM", "title": "Morning Cruise", "description": "Glide past coconut groves, village shores, and watch local life."}, {"timeOrDay": "01:00 PM - 02:00 PM", "title": "Lunch", "description": "Onboard chef serves hot traditional Kerala lunch."}, {"timeOrDay": "02:00 PM - 04:00 PM", "title": "Afternoon Cruise", "description": "Explore deep backwater canals, birdwatching, and tea snacks."}, {"timeOrDay": "04:30 PM", "title": "Checkout", "description": "Check out from houseboat, meet your driver."}],
  },
  {
    id: "backwater-experiences--mangrove-forest-sunrise-kayaking-varkala",
    slug: "mangrove-forest-sunrise-kayaking-varkala",
    categoryId: "backwater-experiences",
    title: "Mangrove Forest Sunrise Kayaking from Varkala",
    subtitle: "Experience the Magic of Sunrise on Kerala's Peaceful Backwaters",
    duration: "3.5 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests.",
    aboutHeading: "Mangrove Forest Sunrise Kayaking",
    overview: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests. After a short safety briefing, paddle through calm backwaters as the rising sun transforms the landscape into a spectacular natural paradise. Discover hidden waterways, observe native wildlife, capture stunning sunrise photographs, and experience one of Kerala's most rewarding eco-adventures. Start your day with one of the most unforgettable nature experiences near Varkala. Paddle through tranquil mangrove waterways as the first rays of sunlight illuminate Kerala's peaceful backwaters. Led by experienced local guides, this beginner-friendly kayaking adventure offers calm waters, abundant birdlife, breathtaking sunrise photography, and an opportunity to discover Kerala's fascinating mangrove ecosystem. Perfect for couples, families, photographers, birdwatchers, and nature lovers seeking a peaceful outdoor experience.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgAdventure, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Calm Canals"}, {"icon": "palmtree", "label": "Coconut Groves"}, {"icon": "camera", "label": "Birdwatching"}, {"icon": "utensils", "label": "Kerala Meals"}, {"icon": "sun", "label": "Golden Hour"}],
    whyChoose: [{"icon": "waves", "title": "Peaceful Palm-Lined Waterways"}, {"icon": "camera", "title": "Village Life & Birdwatching"}, {"icon": "leaf", "title": "Authentic Local Boatmen"}],
    highlights: ["Sunrise Mangrove Kayaking", "Guided Kayaking Adventure", "Explore Hidden Waterways", "Beautiful Sunrise Views", "Excellent Birdwatching"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Breakfast", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "Morning", "title": "Pickup & Departure", "description": "Pickup from Aaditri Villa Inn in Varkala for your Mangrove Forest Sunrise Kayaking from Varkala."}, {"timeOrDay": "Midday", "title": "Guided Exploration", "description": "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests."}, {"timeOrDay": "Return", "title": "Drop-off at Homestay", "description": "Comfortable return transfer back to Aaditri Villa Inn."}],
  },
  {
    id: "backwater-experiences--mangrove-forest-sunset-kayaking-varkala",
    slug: "mangrove-forest-sunset-kayaking-varkala",
    categoryId: "backwater-experiences",
    title: "Mangrove Forest Sunset Kayaking from Varkala",
    subtitle: "Paddle into a Breathtaking Kerala Sunset",
    duration: "3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience.",
    aboutHeading: "Mangrove Forest Sunset Kayaking",
    overview: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience. After a safety briefing, paddle through calm backwaters surrounded by lush greenery while enjoying breathtaking sunset views, peaceful waterways, local wildlife and excellent photography opportunities. End your day with one of the most relaxing and romantic experiences near Varkala. Paddle through peaceful mangrove waterways during sunset as the sky transforms into beautiful shades of orange, pink and gold. Led by experienced local guides, this beginner-friendly kayaking adventure combines nature, wildlife, photography and unforgettable scenery. Enjoy calm waters, spectacular sunset reflections and discover Kerala's fascinating mangrove ecosystem while creating lasting memories.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgAdventure, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Calm Canals"}, {"icon": "palmtree", "label": "Coconut Groves"}, {"icon": "camera", "label": "Birdwatching"}, {"icon": "utensils", "label": "Kerala Meals"}, {"icon": "sun", "label": "Golden Hour"}],
    whyChoose: [{"icon": "waves", "title": "Peaceful Palm-Lined Waterways"}, {"icon": "camera", "title": "Village Life & Birdwatching"}, {"icon": "leaf", "title": "Authentic Local Boatmen"}],
    highlights: ["Sunset kayaking through peaceful mangrove forests", "Guided kayaking with experienced local instructors", "Explore hidden backwater canals", "Spectacular golden-hour scenery", "Beautiful reflections on calm waters"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Meals & refreshments", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "03:30 PM", "title": "Pickup from Varkala", "description": "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. Relax during a comfortable drive through Kerala's scenic countryside towards the beautiful mangrove forests."}, {"timeOrDay": "04:00 PM", "title": "Arrival & Safety Briefing", "description": "Meet your experienced kayaking guide for a short safety briefing and introduction to basic paddling techniques. Receive your kayak, paddle and life jacket before beginning the adventure."}, {"timeOrDay": "04:15 PM", "title": "Sunset Kayaking Experience", "description": "Launch your kayak and paddle through peaceful mangrove waterways as the afternoon light slowly transforms into Kerala's spectacular golden hour. Explore hidden canals surrounded by lush mangrove forests while your guide explains the local ecosystem and helps you spot birds, butterflies, crabs and other wildlife."}, {"timeOrDay": "05:45 PM", "title": "Golden Hour Photography Stop", "description": "Pause at one of the most scenic locations in the backwaters to admire the breathtaking sunset. Capture stunning photographs as the colourful sky reflects beautifully across the calm waterways."}, {"timeOrDay": "06:00 PM", "title": "Continue Kayaking", "description": "Continue your leisurely paddle through the peaceful mangrove forest while enjoying the cool evening breeze, tranquil surroundings and unforgettable sunset atmosphere before returning to the jetty."}, {"timeOrDay": "06:30 PM", "title": "Return to Varkala", "description": "After completing your kayaking adventure, relax during the drive back to Aaditri Villa Inn or your accommodation with unforgettable memories of Kerala's magical sunset backwaters."}],
  },
  {
    id: "backwater-experiences--munroe-island-backwater-tour",
    slug: "munroe-island-backwater-tour",
    categoryId: "backwater-experiences",
    title: "Munroe Island Backwater Tour from Varkala",
    subtitle: "Discover Kerala's Hidden Backwater Paradise",
    duration: "7 Hours",
    price: 2500,
    priceFormatted: "\u20b92,500",
    priceUnit: "Person",
    location: "Munroe Island, Kollam, Kerala",
    shortDescription: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala, followed by a scenic drive to Munroe Island.",
    aboutHeading: "Munroe Island Backwater Tour",
    overview: "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala, followed by a scenic drive to Munroe Island. Upon arrival, board a traditional country boat and begin your cruise through the island's peaceful network of canals. As you glide through the calm backwaters, you'll pass coconut plantations, fishing villages, mangrove forests, and traditional Kerala homes. Watch local fishermen at work, observe native birds, and experience the slow-paced lifestyle that makes Munroe Island one of Kerala's most charming destinations. After the boating experience, guests can enjoy a traditional Kerala lunch (optional) before exploring more of the island and returning comfortably to Varkala. Escape the crowds and experience the authentic beauty of Kerala with our Munroe Island Backwater Tour from Varkala. Located at the meeting point of Ashtamudi Lake and the Kallada River, Munroe Island is a peaceful cluster of eight small islands connected by canals, narrow waterways, and traditional village roads.",
    image: IMAGES.pkgDaytrip,
    gallery: [IMAGES.pkgDaytrip, IMAGES.pkgAdventure, IMAGES.about1, IMAGES.bannerPool],
    features: [{"icon": "waves", "label": "Calm Canals"}, {"icon": "palmtree", "label": "Coconut Groves"}, {"icon": "camera", "label": "Birdwatching"}, {"icon": "utensils", "label": "Kerala Meals"}, {"icon": "sun", "label": "Golden Hour"}],
    whyChoose: [{"icon": "waves", "title": "Peaceful Palm-Lined Waterways"}, {"icon": "camera", "title": "Village Life & Birdwatching"}, {"icon": "leaf", "title": "Authentic Local Boatmen"}],
    highlights: ["Traditional country boat cruise through Munroe Island", "Explore narrow canals and peaceful backwaters", "Experience authentic Kerala village life", "Beautiful coconut plantations and paddy fields", "Bird watching and wildlife spotting"],
    inclusions: ["Hotel pickup and drop-off", "Private air-conditioned transportation", "Traditional country boat cruise", "Experienced local boatman", "Drinking water"],
    exclusions: ["Boat tickets (if not included in your selected package)", "Lunch and refreshments", "Personal expenses", "Guide services (unless requested)"],
    itinerary: [{"timeOrDay": "08:30 AM", "title": "Pickup", "description": "Pickup from Aaditri Villa Inn or your accommodation in Varkala."}, {"timeOrDay": "09:30 AM", "title": "Arrival", "description": "Arrival at Munroe Island backwater jetty."}, {"timeOrDay": "10:00 AM - 12:00 PM", "title": "Boat Cruise", "description": "Traditional country boat cruise through narrow canals."}, {"timeOrDay": "12:30 PM", "title": "Lunch", "description": "Enjoy optional traditional Kerala lunch."}, {"timeOrDay": "01:30 PM", "title": "Explore village", "description": "Explore the village, local markets, and scenic viewpoints."}, {"timeOrDay": "03:00 PM", "title": "Return", "description": "Begin return journey back to Varkala."}],
  },
  {
    id: "adventure-activities--mangrove-forest-sunrise-kayaking-varkala",
    slug: "mangrove-forest-sunrise-kayaking-varkala",
    categoryId: "adventure-activities",
    title: "Mangrove Forest Sunrise Kayaking from Varkala",
    subtitle: "Experience the Magic of Sunrise on Kerala's Peaceful Backwaters",
    duration: "3.5 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests.",
    aboutHeading: "Mangrove Forest Sunrise Kayaking",
    overview: "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests. After a short safety briefing, paddle through calm backwaters as the rising sun transforms the landscape into a spectacular natural paradise. Discover hidden waterways, observe native wildlife, capture stunning sunrise photographs, and experience one of Kerala's most rewarding eco-adventures. Start your day with one of the most unforgettable nature experiences near Varkala. Paddle through tranquil mangrove waterways as the first rays of sunlight illuminate Kerala's peaceful backwaters. Led by experienced local guides, this beginner-friendly kayaking adventure offers calm waters, abundant birdlife, breathtaking sunrise photography, and an opportunity to discover Kerala's fascinating mangrove ecosystem. Perfect for couples, families, photographers, birdwatchers, and nature lovers seeking a peaceful outdoor experience.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgAdventure, IMAGES.pkgDaytrip, IMAGES.pkgVarkala, IMAGES.about2],
    features: [{"icon": "waves", "label": "Guided Kayaking"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "palmtree", "label": "Mangrove Trails"}, {"icon": "sparkles", "label": "Safety Gear"}, {"icon": "camera", "label": "Nature Photos"}],
    whyChoose: [{"icon": "waves", "title": "Beginner-Friendly Guided Sessions"}, {"icon": "palmtree", "title": "Lush Mangrove Forest Canals"}, {"icon": "sun", "title": "Unforgettable Golden Hour Views"}],
    highlights: ["Sunrise Mangrove Kayaking", "Guided Kayaking Adventure", "Explore Hidden Waterways", "Beautiful Sunrise Views", "Excellent Birdwatching"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Breakfast", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "Morning", "title": "Pickup & Departure", "description": "Pickup from Aaditri Villa Inn in Varkala for your Mangrove Forest Sunrise Kayaking from Varkala."}, {"timeOrDay": "Midday", "title": "Guided Exploration", "description": "Enjoy an early morning pickup from Varkala before travelling to Kerala's peaceful mangrove forests."}, {"timeOrDay": "Return", "title": "Drop-off at Homestay", "description": "Comfortable return transfer back to Aaditri Villa Inn."}],
  },
  {
    id: "adventure-activities--mangrove-forest-sunset-kayaking-varkala",
    slug: "mangrove-forest-sunset-kayaking-varkala",
    categoryId: "adventure-activities",
    title: "Mangrove Forest Sunset Kayaking from Varkala",
    subtitle: "Paddle into a Breathtaking Kerala Sunset",
    duration: "3 Hours",
    price: 0,
    priceFormatted: "On Request",
    priceUnit: "Per Person",
    location: "Varkala",
    shortDescription: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience.",
    aboutHeading: "Mangrove Forest Sunset Kayaking",
    overview: "Travel from Varkala to Kerala's beautiful mangrove forests for an unforgettable sunset kayaking experience. After a safety briefing, paddle through calm backwaters surrounded by lush greenery while enjoying breathtaking sunset views, peaceful waterways, local wildlife and excellent photography opportunities. End your day with one of the most relaxing and romantic experiences near Varkala. Paddle through peaceful mangrove waterways during sunset as the sky transforms into beautiful shades of orange, pink and gold. Led by experienced local guides, this beginner-friendly kayaking adventure combines nature, wildlife, photography and unforgettable scenery. Enjoy calm waters, spectacular sunset reflections and discover Kerala's fascinating mangrove ecosystem while creating lasting memories.",
    image: IMAGES.pkgAdventure,
    gallery: [IMAGES.pkgAdventure, IMAGES.pkgDaytrip, IMAGES.pkgVarkala, IMAGES.about2],
    features: [{"icon": "waves", "label": "Guided Kayaking"}, {"icon": "sun", "label": "Sunrise & Sunset"}, {"icon": "palmtree", "label": "Mangrove Trails"}, {"icon": "sparkles", "label": "Safety Gear"}, {"icon": "camera", "label": "Nature Photos"}],
    whyChoose: [{"icon": "waves", "title": "Beginner-Friendly Guided Sessions"}, {"icon": "palmtree", "title": "Lush Mangrove Forest Canals"}, {"icon": "sun", "title": "Unforgettable Golden Hour Views"}],
    highlights: ["Sunset kayaking through peaceful mangrove forests", "Guided kayaking with experienced local instructors", "Explore hidden backwater canals", "Spectacular golden-hour scenery", "Beautiful reflections on calm waters"],
    inclusions: ["Hotel pickup & drop-off", "Private transportation", "Guided kayaking experience", "Kayak & paddle", "Life jacket", "Professional local guide"],
    exclusions: ["Meals & refreshments", "Personal expenses", "Travel insurance"],
    itinerary: [{"timeOrDay": "03:30 PM", "title": "Pickup from Varkala", "description": "Your journey begins with pickup from Aaditri Villa Inn or your accommodation in Varkala. Relax during a comfortable drive through Kerala's scenic countryside towards the beautiful mangrove forests."}, {"timeOrDay": "04:00 PM", "title": "Arrival & Safety Briefing", "description": "Meet your experienced kayaking guide for a short safety briefing and introduction to basic paddling techniques. Receive your kayak, paddle and life jacket before beginning the adventure."}, {"timeOrDay": "04:15 PM", "title": "Sunset Kayaking Experience", "description": "Launch your kayak and paddle through peaceful mangrove waterways as the afternoon light slowly transforms into Kerala's spectacular golden hour. Explore hidden canals surrounded by lush mangrove forests while your guide explains the local ecosystem and helps you spot birds, butterflies, crabs and other wildlife."}, {"timeOrDay": "05:45 PM", "title": "Golden Hour Photography Stop", "description": "Pause at one of the most scenic locations in the backwaters to admire the breathtaking sunset. Capture stunning photographs as the colourful sky reflects beautifully across the calm waterways."}, {"timeOrDay": "06:00 PM", "title": "Continue Kayaking", "description": "Continue your leisurely paddle through the peaceful mangrove forest while enjoying the cool evening breeze, tranquil surroundings and unforgettable sunset atmosphere before returning to the jetty."}, {"timeOrDay": "06:30 PM", "title": "Return to Varkala", "description": "After completing your kayaking adventure, relax during the drive back to Aaditri Villa Inn or your accommodation with unforgettable memories of Kerala's magical sunset backwaters."}],
  },
];

export type FacilityItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: "beds" | "wifi" | "ac" | "dining" | "parking" | "support";
};

export const FACILITIES: FacilityItem[] = [
  {
    id: "comfortable-beds",
    title: "Comfortable Beds",
    subtitle: "Relax and recharge",
    icon: "beds",
  },
  {
    id: "free-wifi",
    title: "Free Wi-Fi",
    subtitle: "High-speed internet",
    icon: "wifi",
  },
  {
    id: "air-conditioning",
    title: "Air Conditioning",
    subtitle: "Cool & comfortable rooms",
    icon: "ac",
  },
  {
    id: "dining",
    title: "Dining (On Request)",
    subtitle: "Homely & hygienic meals",
    icon: "dining",
  },
  {
    id: "parking-facility",
    title: "Parking Facility",
    subtitle: "Safe & convenient",
    icon: "parking",
  },
  {
    id: "guest-support",
    title: "Guest Support",
    subtitle: "Always at your service",
    icon: "support",
  },
];

export const PLAN_STAY_FEATURES = [
  {
    id: "easy-booking",
    title: "Easy Booking",
    subtitle: "Quick & hassle-free",
    icon: "booking" as const,
  },
  {
    id: "direct-support",
    title: "Direct Support",
    subtitle: "We're here to help",
    icon: "support" as const,
  },
  {
    id: "safe-reliable",
    title: "Safe & Reliable",
    subtitle: "A trusted stay in Varkala",
    icon: "shield" as const,
  },
];
