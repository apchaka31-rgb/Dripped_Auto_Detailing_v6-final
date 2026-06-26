export const site = {
  name: "Dripped Auto Detailing",
  shortName: "Dripped Detailing LV",
  domain: "https://www.drippeddetailinglv.com",
  city: "Las Vegas",
  region: "NV",
  phone: "725-306-7008",
  phoneHref: "tel:+17253067008",
  smsHref: "sms:+17253067008",
  email: "",
  instagram: "https://www.instagram.com/drippeddetailinglv/",
  googleBusinessUrl: "https://www.google.com/maps/search/?api=1&query=Dripped%20Auto%20Detailing%20Las%20Vegas%20NV",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dripped%20Auto%20Detailing%20Las%20Vegas%20NV",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3216.118254543729!2d-115.3021218241372!3d36.28518047239851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c893d73f3ae61b%3A0x96586882a23ac7ee!2sDripped%20Auto%20Detailing!5e0!3m2!1sen!2sus!4v1782411247528!5m2!1sen!2sus",
  rating: "5.0",
  reviewCount: "12+",
  tagline: "Premium Detailing with Quality and Precision that come to you.",
  description:
    "Luxury mobile auto detailing in Las Vegas, Nevada specializing in interior detailing, exterior detailing, interior restore details, ceramic coatings, maintenance plans, boat detailing, and paint protection.",
} as const;

export type VehicleId = "sedan" | "midSuv" | "truck";
export type PriceMap = Record<VehicleId, number>;

export const vehicleTypes: { id: VehicleId; label: string; description: string }[] = [
  { id: "sedan", label: "Sedan / Coupe", description: "Cars, coupes, and smaller compact vehicles" },
  { id: "midSuv", label: "Mid-size SUV", description: "Crossovers and most 2-row SUVs" },
  { id: "truck", label: "Truck / Full-size SUV", description: "Trucks, larger SUVs, and full-size vehicles" },
];

export type Service = {
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  bestFor: string;
  duration: string;
  priceNote?: string;
  prices: PriceMap;
  includes: string[];
  process: string[];
  seoTitle: string;
  seoDescription: string;
};

export type AddOn = {
  id: string;
  name: string;
  description: string;
  price: number | PriceMap;
  displayPrice: string;
};

export type QuotePackage = {
  id: string;
  name: string;
  description: string;
  prices: PriceMap;
};

export const services: Service[] = [
  {
    slug: "exterior-detail",
    name: "Exterior Detail",
    eyebrow: "Mobile Exterior Wash",
    shortDescription: "A safe exterior reset with foam wash, clean wheels, dressed tires, and streak-free glass.",
    description:
      "Our Exterior Detail focuses on safely removing dirt and grime while restoring a clean, glossy finish that is ready for the Vegas sun.",
    bestFor: "Routine upkeep, dusty daily drivers, and customers who want a clean exterior finish without a full interior package.",
    duration: "45-90 minutes",
    prices: { sedan: 50, midSuv: 60, truck: 70 },
    includes: [
      "Vehicle is pre-washed to remove dirt and grime from the surface to help avoid scratching the vehicle.",
      "A PH-balanced foam contact wash is performed to clean the paint safely.",
      "Wheels and tires are foamed up and washed thoroughly.",
      "Tires receive a dressing to bring back that like-new shine.",
      "Door jambs are cleaned.",
      "Windows are left streak-free.",
    ],
    process: ["Pre-wash", "Foam contact wash", "Wheel and tire cleaning", "Drying", "Tire dressing", "Final inspection"],
    seoTitle: "Exterior Detail Las Vegas | Mobile Car Wash & Exterior Detailing",
    seoDescription:
      "Book a mobile Exterior Detail in Las Vegas from Dripped Auto Detailing. Safe foam wash, clean wheels and tires, streak-free glass, and a glossy exterior finish.",
  },
  {
    slug: "essential-detail",
    name: "Essential Detail",
    eyebrow: "Interior + Exterior Reset",
    shortDescription: "A clean daily-driver reset inside and out with vacuuming, wipe-downs, and odor neutralization.",
    description:
      "The Essential Detail is the go-to package for customers who want both the exterior and interior refreshed without jumping into a heavy restoration.",
    bestFor: "Regular maintenance, first-time clients, and daily drivers that need a simple complete reset.",
    duration: "1.5-2.5 hours",
    prices: { sedan: 120, midSuv: 140, truck: 160 },
    includes: [
      'Includes "Exterior Detail".',
      "Full interior vacuum and blowout.",
      "Basic scrub and wipe down of door panels, dashboard, and center console.",
      "Odor neutralization.",
      "Streak-free windows.",
    ],
    process: ["Exterior wash", "Interior vacuum and blowout", "Interior wipe-down", "Odor neutralization", "Glass cleaning", "Final walkthrough"],
    seoTitle: "Essential Car Detail Las Vegas | Mobile Interior & Exterior Detail",
    seoDescription:
      "Essential Detail packages in Las Vegas with mobile interior vacuuming, wipe-down, odor neutralization, exterior wash, and streak-free windows.",
  },
  {
    slug: "premium-detail",
    name: "Premium Detail",
    eyebrow: "Deep Interior + Protected Exterior",
    shortDescription: "A deeper reset with upgraded protection, better gloss, and interior ozone treatment.",
    description:
      "The Premium Detail upgrades the basic detail with better exterior protection and a deeper interior refresh for customers who want more noticeable results.",
    bestFor: "Vehicles with moderate grime, families, and customers who want more gloss and interior freshness than an Essential Detail.",
    duration: "2-3.5 hours",
    prices: { sedan: 150, midSuv: 170, truck: 190 },
    includes: [
      'Includes "Essential Detail".',
      "Exterior plastics coated and protected.",
      "2-3 month exterior wax for enhanced paint gloss and protection.",
      "Interior ozone treatment.",
    ],
    process: ["Exterior wash", "Interior reset", "Exterior plastics protection", "Wax application", "Ozone treatment", "Final inspection"],
    seoTitle: "Premium Auto Detailing Las Vegas | Mobile Premium Detail",
    seoDescription:
      "Premium mobile auto detailing in Las Vegas with upgraded exterior protection, wax, coated plastics, and interior ozone treatment.",
  },
  {
    slug: "dripped-out-detail",
    name: "Dripped Out Detail",
    eyebrow: "Best Value Detail",
    shortDescription: "Our signature package with decontamination, ceramic SiO2 protection, and interior conditioning.",
    description:
      "The Dripped Out Detail is our signature package for customers who want the full transformation and the best value in one detail.",
    bestFor: "Vehicles that need a full glow-up, customers chasing more gloss, and clients who want premium protection inside and out.",
    duration: "3-5 hours",
    prices: { sedan: 200, midSuv: 250, truck: 300 },
    includes: [
      'Includes "Premium Detail".',
      "Iron decontamination and clay bar treatment to remove contaminants in the paint and leave a smooth glass-like finish.",
      "Ceramic SiO2 sealant applied for up to 8 months of paint protection from UV, heat, dirt, and grime.",
      "All interior vinyl and leather surfaces conditioned and coated for up to 6 weeks of protection against UV, dirt, and grime.",
    ],
    process: ["Premium detail prep", "Iron decontamination", "Clay bar treatment", "Ceramic SiO2 sealant", "Interior conditioning", "Final gloss inspection"],
    seoTitle: "Dripped Out Detail Las Vegas | Premium Mobile Detailing Package",
    seoDescription:
      "Book the Dripped Out Detail in Las Vegas. Premium mobile detailing with clay treatment, iron decon, ceramic SiO2 sealant, and interior conditioning.",
  },
  {
    slug: "interior-restore-detail",
    name: "Interior Restore Detail",
    eyebrow: "Interior Restoration",
    shortDescription: "A deeper interior-focused package for heavy buildup, odors, and vehicles that need a real reset.",
    description:
      "The Interior Restore Detail is designed for interiors that need more attention than a maintenance clean. It targets dirt buildup, odor issues, and heavily used cabin surfaces.",
    bestFor: "Heavier interior messes, neglected cabins, lingering odors, and vehicles that need a stronger interior reset.",
    duration: "2.5-4.5 hours",
    prices: { sedan: 250, midSuv: 300, truck: 350 },
    includes: [
      "Full interior vacuum and blowout.",
      "Deep scrub and wipe down of plastics, vinyl, leather, and high-touch surfaces.",
      "Interior stain spot treatment where needed.",
      "Door panels, dashboard, center console, and crevices cleaned thoroughly.",
      "Interior glass cleaned streak-free.",
      "Odor neutralization for a fresher cabin finish.",
    ],
    process: ["Interior inspection", "Blowout and vacuum", "Deep interior wipe-down", "Spot treatment", "Glass and odor reset", "Final interior check"],
    seoTitle: "Interior Restore Detail Las Vegas | Deep Interior Car Detailing",
    seoDescription:
      "Interior Restore Detail in Las Vegas for vehicles that need a deeper cabin reset with vacuuming, scrub-downs, odor neutralization, and interior refresh work.",
  },
  {
    slug: "ceramic-coatings",
    name: "Ceramic Coating",
    eyebrow: "Paint Protection",
    shortDescription: "Long-term ceramic protection with gloss, depth, paint correction, and Vegas-ready UV defense.",
    description:
      "Our ceramic coating packages deliver ultimate depth, gloss, and protection against UV rays, oxidation, dirt, debris, and other contaminants for years.",
    bestFor: "Newer vehicles, paint you want to preserve, and owners who want long-term gloss and easier maintenance.",
    duration: "1-2 days depending on prep and paint condition",
    priceNote:
      "Ceramic packages are designed for new vehicle paint protection. An additional $200 will be added if the vehicle requires heavy paint correction.",
    prices: { sedan: 650, midSuv: 850, truck: 850 },
    includes: [
      "Cracks, crevices, emblems, and gas cap thoroughly cleaned.",
      "100% foam hand wash.",
      "Iron and clay decontamination.",
      "Wheels and tires cleaned.",
      "Streak-free windows and mirrors.",
      "1-step light paint correction and polish.",
      "Ceramic coating applied.",
    ],
    process: ["Prep wash", "Iron and clay decontamination", "Paint correction", "Polish", "Ceramic coating application", "Cure and final inspection"],
    seoTitle: "Ceramic Coating Las Vegas | Mobile Paint Protection",
    seoDescription:
      "Ceramic coating in Las Vegas with paint prep, iron and clay decontamination, 1-step correction, gloss enhancement, and long-term UV protection.",
  },
  {
    slug: "maintenance-plans",
    name: "Maintenance Plans",
    eyebrow: "Bi-weekly & Monthly Plans",
    shortDescription: "Recurring upkeep plans to keep your vehicle glossy, clean, and easy to maintain.",
    description:
      "Our maintenance plans are built to keep vehicles looking sharp between major details and help protect the work already done.",
    bestFor: "Busy clients, returning maintenance customers, and anyone who wants their vehicle consistently clean year-round.",
    duration: "60-120 minutes per visit",
    priceNote: "Requires minimum purchase of at least the Essential Detail in order to enroll in a bi-weekly or monthly plan.",
    prices: { sedan: 80, midSuv: 80, truck: 80 },
    includes: [
      "100% foam hand wash.",
      "Wheels and tires cleaned.",
      "Tires dressed.",
      "Ceramic detail spray to leave the vehicle glossy and hydrophobic.",
      "Door jambs cleaned.",
      "Basic scrub and wipe down of interior plastic and leather surfaces.",
      "Interior blowout and vacuum.",
      "Windows cleaned.",
    ],
    process: ["Foam wash", "Wheel and tire cleaning", "Interior vacuum and wipe-down", "Ceramic detail spray", "Glass cleaning", "Maintenance reset"],
    seoTitle: "Maintenance Detail Plans Las Vegas | Bi-weekly & Monthly Mobile Detailing",
    seoDescription:
      "Maintenance detail plans in Las Vegas with bi-weekly and monthly mobile service to keep your vehicle glossy, clean, and protected.",
  },
  {
    slug: "boat-detailing",
    name: "Boat Detailing",
    eyebrow: "Marine Detailing",
    shortDescription: "Boat detailing by the foot with exterior, essential, premium, and ceramic coating packages.",
    description:
      "We offer mobile boat detailing with packages built around the amount of cleaning, protection, and correction your boat needs.",
    bestFor: "Boat owners who want clean gel coat, cleaner interiors, better UV protection, and long-term shine.",
    duration: "Varies by boat size and condition",
    priceNote:
      "Boat detailing pricing is by the foot. Final quotes depend on length, condition, oxidation, upholstery, carpet, and requested protection.",
    prices: { sedan: 12, midSuv: 15, truck: 20 },
    includes: [
      "Exterior package includes a 100% foam hand wash including the trailer and an SiO2 spray sealant for UV protection.",
      "Essential package includes a 100% foam hand wash, full interior vacuum, cleaned windows, and a basic interior wipe down and sanitizing.",
      "Premium package adds VRT coating for vinyl, plastic, and leather surfaces plus deep sanitation and cleaning of upholstery and carpet.",
      "Ceramic coating package includes a 24-month ceramic coating, 2-step paint correction and polish, and water spot removal.",
    ],
    process: ["Measure the boat", "Select package", "Wash and clean", "Interior or protection work", "Final inspection", "Maintenance recommendations"],
    seoTitle: "Boat Detailing Las Vegas | Mobile Marine Detailing by the Foot",
    seoDescription:
      "Boat detailing in Las Vegas with exterior, essential, premium, and ceramic coating packages priced by the foot.",
  },
  {
    slug: "add-ons",
    name: "Add-ons",
    eyebrow: "Upgrade Your Detail",
    shortDescription: "Targeted upgrades for protection, odor removal, engine bays, and interior trouble spots.",
    description:
      "Add-ons let you tailor your detail to the actual needs of your vehicle, whether that means extra protection, odor removal, or problem-area cleaning.",
    bestFor: "Customers who want more protection, deeper cleaning, or targeted upgrades without changing to a completely different package.",
    duration: "Adds 15-90 minutes depending on service",
    prices: { sedan: 30, midSuv: 30, truck: 30 },
    includes: [
      "Leather and vinyl conditioning and coating.",
      "Mat shampooing and interior sanitizing with ozone treatment.",
      "Ceramic SiO2 sealant with iron decon and clay.",
      "Excessive pet hair removal.",
      "Engine bay detail.",
    ],
    process: ["Inspect vehicle", "Select upgrades", "Perform add-on service", "Final quality check"],
    seoTitle: "Auto Detailing Add-ons Las Vegas | Protection, Ozone, Engine Bay & More",
    seoDescription:
      "Upgrade your Las Vegas mobile detail with interior protection, odor removal, ceramic SiO2 sealant, pet hair removal, and engine bay detailing.",
  },
];

export const corePackages = services.filter((service) =>
  [
    "exterior-detail",
    "essential-detail",
    "premium-detail",
    "dripped-out-detail",
    "interior-restore-detail",
    "ceramic-coatings",
    "maintenance-plans",
  ].includes(service.slug),
);

export const ceramicPackages = [
  {
    name: "36-Month Ceramic Coating",
    prices: { sedan: 650, midSuv: 850, truck: 850 },
    description: "New vehicle paint protection package with long-term gloss and UV defense.",
  },
  {
    name: "60-Month Ceramic Coating",
    prices: { sedan: 950, midSuv: 1150, truck: 1150 },
    description: "Extended protection package for customers who want maximum longevity and shine.",
  },
] as const;

export const addOns: AddOn[] = [
  {
    id: "leather-vinyl-conditioning",
    name: "Leather & Vinyl Conditioning and Coating",
    description:
      "Added layer of protection for your leather and vinyl surfaces. Helps protect against UV in the Vegas heat, repels dirt and grime, and promotes interior longevity.",
    price: 30,
    displayPrice: "$30",
  },
  {
    id: "mat-shampoo-ozone",
    name: "Mat Shampooing & Interior Sanitizing w/ Ozone Treatment",
    description:
      "Built for lingering smells and odors. Includes full shampooing of carpeted mats, stain removal, and deodorizing the interior with our ozone treatment.",
    price: 50,
    displayPrice: "$50",
  },
  {
    id: "ceramic-sio2-sealant",
    name: "Ceramic SiO2 Sealant (includes iron decon & clay)",
    description:
      "Protect your paint from Vegas heat and UV. Includes pre-wash, foam contact wash, iron decon, clay treatment, and a ceramic sealant for up to 3 months of protection.",
    price: { sedan: 80, midSuv: 120, truck: 120 },
    displayPrice: "Sedan $80 • SUV/Truck $120",
  },
  {
    id: "pet-hair-removal",
    name: "Excessive Pet Hair Removal",
    description: "Upcharge fee for excessive pet hair removal.",
    price: 30,
    displayPrice: "$30",
  },
  {
    id: "engine-bay-detail",
    name: "Engine Bay Detail",
    description:
      "Foam wash with degreaser to break down grease and grime, followed by a protective dressing for a clean matte finish. Battery, fuse box, and intake are covered and protected.",
    price: 50,
    displayPrice: "$50",
  },
] as const;

export const quotePackages: QuotePackage[] = [
  { id: "exterior-detail", name: "Exterior Detail", description: "Safe exterior reset", prices: { sedan: 50, midSuv: 60, truck: 70 } },
  { id: "essential-detail", name: "Essential Detail", description: "Interior + exterior reset", prices: { sedan: 120, midSuv: 140, truck: 160 } },
  { id: "premium-detail", name: "Premium Detail", description: "Deeper clean with protection", prices: { sedan: 150, midSuv: 170, truck: 190 } },
  { id: "dripped-out-detail", name: "Dripped Out Detail", description: "Signature premium package", prices: { sedan: 200, midSuv: 250, truck: 300 } },
  { id: "interior-restore-detail", name: "Interior Restore Detail", description: "Deep interior reset", prices: { sedan: 250, midSuv: 300, truck: 350 } },
  { id: "ceramic-36", name: "Ceramic Coating - 36 Month", description: "Long-term paint protection", prices: { sedan: 650, midSuv: 850, truck: 850 } },
  { id: "ceramic-60", name: "Ceramic Coating - 60 Month", description: "Maximum ceramic protection", prices: { sedan: 950, midSuv: 1150, truck: 1150 } },
  { id: "maintenance-biweekly", name: "Maintenance Plan - Bi-weekly", description: "Recurring upkeep every 2 weeks", prices: { sedan: 80, midSuv: 80, truck: 80 } },
  { id: "maintenance-monthly", name: "Maintenance Plan - Monthly", description: "Recurring upkeep every month", prices: { sedan: 100, midSuv: 100, truck: 100 } },
];

export const maintenancePlans = [
  {
    name: "Bi-weekly Maintenance",
    price: 80,
    cadence: "Every 2 weeks",
    note: "Flat rate per car. Requires a minimum purchase of at least the Essential Detail before enrolling.",
  },
  {
    name: "Monthly Maintenance",
    price: 100,
    cadence: "Every month",
    note: "Flat rate per car. Perfect for clients who want a consistently clean vehicle without booking a full reset every time.",
  },
];

export const boatClasses = [
  { name: "Class 1", range: "0-16 ft" },
  { name: "Class 2", range: "17-26 ft" },
  { name: "Class 3", range: "27-40 ft" },
];

export const boatPackages = [
  {
    name: "Exterior",
    price: 12,
    unit: "/ft",
    includes: [
      "100% foam hand wash (includes trailer).",
      "SiO2 spray sealant for UV protection.",
    ],
  },
  {
    name: "Essential",
    price: 15,
    unit: "/ft",
    includes: [
      "100% foam hand wash.",
      "Full interior vacuum.",
      "Windows cleaned.",
      "Basic wipe down and sanitizing of interior.",
    ],
  },
  {
    name: "Premium",
    price: 20,
    unit: "/ft",
    includes: [
      "VRT coating for all vinyl, plastic, and leather surfaces to protect against UV, grime, and dirt.",
      "Full and deep sanitation and cleaning of upholstery and carpet.",
    ],
  },
  {
    name: "Ceramic Coating",
    price: 35,
    unit: "/ft",
    includes: [
      "24-month ceramic coating.",
      "2-step paint correction and polish for maximum gloss, depth, and protection.",
      "Water spot removal.",
    ],
  },
] as const;

export const serviceAreas = [
  {
    slug: "summerlin",
    name: "Summerlin",
    description:
      "Premium mobile detailing for Summerlin vehicles, from daily drivers to luxury SUVs parked through desert sun and dust.",
  },
  {
    slug: "centennial-hills",
    name: "Centennial Hills",
    description:
      "Mobile detailing in Centennial Hills with convenient service at home, apartments, offices, and neighborhood driveways.",
  },
  {
    slug: "north-las-vegas",
    name: "North Las Vegas",
    description:
      "Interior, exterior, ceramic coating, and maintenance detailing services for North Las Vegas drivers who want shop-quality results without the shop trip.",
  },
  {
    slug: "aliante",
    name: "Aliante",
    description:
      "Mobile detailing for Aliante residents who want clean interiors, glossy paint, protected surfaces, and recurring maintenance options.",
  },
  {
    slug: "henderson",
    name: "Henderson",
    description:
      "Mobile car detailing serving Henderson with premium packages for interiors, exteriors, ceramic coatings, and family vehicle resets.",
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    description:
      "Luxury mobile auto detailing across Las Vegas with packages for sedans, coupes, SUVs, trucks, exotics, boats, and protected vehicles.",
  },
];

export const whyChooseUs = [
  { title: "Fully mobile convenience", text: "We come to you with the process, products, and attention your vehicle deserves." },
  { title: "Built for Vegas conditions", text: "Heat, dust, hard water, UV, and road film are treated like the enemies they are." },
  { title: "Luxury-level care", text: "Safe washing, detailed interiors, clean glass, dressed tires, and proper protection at every step." },
  { title: "5+ years of experience", text: "Experience-backed detailing with clear packages, professional communication, and repeatable results." },
];

export const faqs = [
  {
    q: "Are you fully mobile?",
    a: "Yes. Dripped Auto Detailing is a mobile detailing service in Las Vegas. We come to your home, workplace, apartment, or approved service location.",
  },
  {
    q: "What areas do you service?",
    a: "We serve Las Vegas, Summerlin, Centennial Hills, North Las Vegas, Aliante, Henderson, and nearby areas depending on schedule availability.",
  },
  {
    q: "How long does a detail take?",
    a: "Most details take 45 minutes to 5 hours depending on vehicle size, package, condition, and add-ons. Ceramic coating and correction work can take longer.",
  },
  {
    q: "What package should I choose?",
    a: "Choose Exterior for a quick outside reset, Essential for a basic inside-and-out clean, Premium for a deeper clean, Dripped Out for the signature package, and Interior Restore when the cabin needs extra attention.",
  },
  {
    q: "Do maintenance plans require a first detail?",
    a: "Yes. Maintenance plans require at least an Essential Detail first so the vehicle starts from a clean baseline and can be maintained properly.",
  },
  {
    q: "Are prices final?",
    a: "Online quotes are estimates. Final pricing can change based on vehicle condition, excessive pet hair, heavy stains, oxidation, size, or special requests. Heavy paint correction for ceramic coating adds $200.",
  },
  {
    q: "Do ceramic coatings replace washing?",
    a: "No. Ceramic coatings make maintenance easier and add protection, but your vehicle still needs safe washes to preserve the coating and finish.",
  },
  {
    q: "Can you detail boats?",
    a: "Yes. Boat detailing is priced by the foot with Exterior, Essential, Premium, and Ceramic Coating packages.",
  },
];

export const blogPosts = [
  {
    slug: "how-often-should-you-detail-your-car-in-las-vegas",
    title: "How Often Should You Detail Your Car in Las Vegas?",
    excerpt:
      "A practical schedule for keeping your vehicle clean through Vegas heat, dust, parking lots, and daily driving.",
    body: `Las Vegas vehicles deal with dust, dry heat, sun exposure, road film, and hard-water spotting. A good baseline is a full detail every 2-4 months and a maintenance wash every 2-4 weeks depending on how the vehicle is driven and stored.\n\nIf your vehicle is black, parked outside, driven daily, or used by kids and pets, a recurring maintenance plan usually makes more sense than waiting until the car is heavily soiled again. The cleaner the vehicle stays, the safer and faster every follow-up wash becomes.\n\nFor coated vehicles, maintenance is even more important. Ceramic coatings help with gloss and protection, but they still need safe washing to keep the surface performing correctly.`,
  },
  {
    slug: "ceramic-coating-vs-wax-las-vegas",
    title: "Ceramic Coating vs Wax in Las Vegas",
    excerpt:
      "Wax can boost shine quickly, but ceramic coating is the stronger option for longer Las Vegas UV and maintenance protection.",
    body: `Wax and sealants are great short-term upgrades for gloss, slickness, and water behavior. They are affordable, fast to add, and perfect for customers who want a clean finish after a detail.\n\nCeramic coating is different. It is a longer-term paint protection option designed to bond to properly prepped paint. In Las Vegas, that matters because UV exposure, dust, water spots, and heat can punish an unprotected finish.\n\nChoose wax or SiO2 spray if you want a budget-friendly boost. Choose ceramic coating if you plan to keep the vehicle, want easier washes, and care about long-term protection.`,
  },
  {
    slug: "protecting-your-car-from-las-vegas-heat",
    title: "Protecting Your Car from Las Vegas Heat",
    excerpt:
      "Simple ways to reduce fading, oxidation, interior wear, and hard-water spotting in the desert.",
    body: `Las Vegas heat is rough on paint, plastics, rubber, leather, and glass. The best protection starts with consistent washing, safe drying, and keeping dust and minerals from sitting on the surface too long.\n\nFor the exterior, a wax, sealant, SiO2 spray, or ceramic coating can help reduce UV damage and make the vehicle easier to clean. For the interior, regular vacuuming, wipe-downs, conditioning where appropriate, and sunshade use can slow fading and cracking.\n\nThe biggest mistake is waiting until the vehicle looks destroyed before booking a detail. Maintenance is cheaper, safer, and better for the finish than emergency cleanup.`,
  },
];
