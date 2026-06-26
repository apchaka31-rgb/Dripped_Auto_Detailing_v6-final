export type GalleryImage = {
  src: string;
  alt: string;
  category: string;
  title: string;
};

export const galleryImages: GalleryImage[] = [
  { src: "/gallery/01-mercedes-suv-exterior-detail.webp", alt: "White Mercedes SUV after a mobile exterior detail in Las Vegas", category: "Exterior Detail", title: "Mercedes SUV Exterior Detail" },
  { src: "/gallery/02-silverado-truck-mobile-detail.webp", alt: "White Silverado truck after a mobile detailing service", category: "Truck Detail", title: "Silverado Truck Detail" },
  { src: "/gallery/03-black-suv-las-vegas-detail.webp", alt: "Black SUV cleaned and finished by Dripped Auto Detailing", category: "Exterior Detail", title: "Black SUV Detail" },
  { src: "/gallery/04-mercedes-gle-premium-detail.webp", alt: "Mercedes GLE after premium mobile detailing service", category: "Premium Detail", title: "Mercedes GLE Premium Detail" },
  { src: "/gallery/05-range-rover-detail-las-vegas.webp", alt: "White Range Rover after a premium exterior detail", category: "Premium Detail", title: "Range Rover Detail" },
  { src: "/gallery/06-porsche-gt3-rs-detail.webp", alt: "White Porsche GT3 RS prepared with luxury detailing care", category: "Exotic Detail", title: "Porsche GT3 RS" },
  { src: "/gallery/07-porsche-gt3-rs-showroom-detail.webp", alt: "Pink Porsche GT3 RS in showroom condition after detailing", category: "Exotic Detail", title: "Showroom Porsche Finish" },
  { src: "/gallery/08-red-corvette-detail.webp", alt: "Red Corvette detailed by Dripped Auto Detailing", category: "Exotic Detail", title: "Corvette Detail" },
  { src: "/gallery/09-mercedes-engine-bay-before.webp", alt: "Mercedes engine bay after cleaning", category: "Engine Bay", title: "Engine Bay After" },
  { src: "/gallery/10-mercedes-engine-bay-after.webp", alt: "Mercedes engine bay before cleaning", category: "Engine Bay", title: "Engine Bay Before" },
  { src: "/gallery/11-mercedes-s-class-premium-detail.webp", alt: "Mercedes S-Class after premium detailing", category: "Premium Detail", title: "S-Class Premium Detail" },
  { src: "/gallery/12-bmw-foam-wash-before.webp", alt: "Black BMW covered in foam during mobile exterior wash", category: "Before / Foam", title: "BMW Foam Wash" },
  { src: "/gallery/13-black-bmw-after-detail.webp", alt: "Black BMW after exterior detail with glossy finish", category: "After Detail", title: "BMW Finished Detail" },
  { src: "/gallery/14-wheel-detail-closeup.webp", alt: "Close-up of cleaned wheel and tire detail", category: "Wheels & Tires", title: "Wheel Detail" },
  { src: "/gallery/15-rivian-exterior-detail.webp", alt: "White Rivian after mobile exterior detail", category: "Exterior Detail", title: "Rivian Exterior Detail" },
  { src: "/gallery/16-charger-exterior-detail.webp", alt: "White Dodge Charger after mobile detail service", category: "Exterior Detail", title: "Charger Detail" },
  { src: "/gallery/17-gmc-truck-foam-wash.webp", alt: "GMC truck covered in foam during wash process", category: "Before / Foam", title: "GMC Foam Wash" },
  { src: "/gallery/18-black-gmc-truck-after-detail.webp", alt: "Black GMC truck after a complete exterior detail", category: "After Detail", title: "GMC After Detail" },
  { src: "/gallery/19-white-gmc-truck-premium-detail.webp", alt: "White GMC truck after a premium detail", category: "Premium Detail", title: "White GMC Premium Detail" },
  { src: "/gallery/20-jaguar-suv-detail-las-vegas.webp", alt: "Jaguar SUV after mobile detailing in Las Vegas", category: "Premium Detail", title: "Jaguar SUV Detail" },
  { src: "/gallery/21-suv-foam-wash-before.webp", alt: "SUV covered in foam during mobile exterior wash", category: "Before / Foam", title: "SUV Foam Wash" },
];

export const reviewScreenshots = [
  { src: "/reviews/review-01.webp", alt: "Google review from Ryan Maes recommending Alex and Dripped Auto Detailing", customer: "Ryan Maes", quote: "Not only amazing at detailing cars but an even better human being." },
  { src: "/reviews/review-02.webp", alt: "Google review from Branson Emett praising fast mobile detailing", customer: "Branson Emett", quote: "Great service and communication." },
  { src: "/reviews/review-03.webp", alt: "Google review from Gil Sanchez praising communication and professionalism", customer: "Gil Sanchez", quote: "Great communication. Fantastic job and super courteous." },
  { src: "/reviews/review-04.webp", alt: "Google review from Jennifer Brehm about a van detail", customer: "Jennifer Brehm", quote: "Alex did a wonderful job on our van." },
  { src: "/reviews/review-05.webp", alt: "Google review from Jingle Ramos about a husky and two cars", customer: "Jingle Ramos", quote: "Very happy with the service." },
  { src: "/reviews/review-06.webp", alt: "Google review from Rogan Ferguson about Model Y ceramic coat", customer: "Rogan Ferguson", quote: "Did an amazing job on my Model Y." },
  { src: "/reviews/review-07.webp", alt: "Google review from Cleveland Hunter praising the service", customer: "Cleveland Hunter", quote: "Very good and professional job." },
  { src: "/reviews/review-08.webp", alt: "Google review from Selena Castro saying job very well done", customer: "Selena Castro", quote: "Job very well done!" },
  { src: "/reviews/review-09.webp", alt: "Google review from Eric Godfirnon praising outstanding results", customer: "Eric Godfirnon", quote: "Outstanding results in a short time." },
  { src: "/reviews/review-10.webp", alt: "Google review from Kyle Denman praising flexibility", customer: "Kyle Denman", quote: "Fantastic job and flexible with scheduling." },
  { src: "/reviews/review-11.webp", alt: "Google review from Oscar Nieto recommending the service", customer: "Oscar Nieto", quote: "Phenomenal service!" },
  { src: "/reviews/review-12.webp", alt: "Google review from Tee Cast praising products and timing", customer: "Tee Cast", quote: "Great job. I appreciate the time spent." },
];

export const beforeAfterImages = [
  {
    before: "/before-after/before-bmw-foam-wash.webp",
    after: "/before-after/after-bmw-detail.webp",
    alt: "Black BMW before and after exterior detailing",
    title: "BMW Foam Wash to Gloss Finish",
  },
  {
    before: "/before-after/before-gmc-foam-wash.webp",
    after: "/before-after/after-gmc-truck-detail.webp",
    alt: "GMC truck before and after mobile detailing",
    title: "GMC Truck Exterior Reset",
  },
  {
    before: "/before-after/before-engine-bay.webp",
    after: "/before-after/after-engine-bay.webp",
    alt: "Mercedes engine bay before and after cleaning",
    title: "Engine Bay Clean-Up",
  },
];
