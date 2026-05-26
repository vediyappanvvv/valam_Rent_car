export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "FAQ's", href: "#cars" },
  { label: "Blog", href: "#cars" },
  { label: "Contact Us", href: "#contact" },
];

export const heroFeatures = [
  "24/7 roadside assistance",
  "Wide range of well-maintained cars",
  "Doorstep pickup & drop",
  "Transparent pricing with no hidden fees",
];

export const offers = [
  { discount: "10%", title: "Weekend getaway", detail: "Book Fri–Sun and save on hatchbacks." },
  { discount: "10%", title: "First ride bonus", detail: "New users get instant savings on first booking." },
  { discount: "10%", title: "Long-term rental", detail: "7+ days rental with extra benefits." },
  { discount: "10%", title: "Airport transfer", detail: "Flat rates for airport pickup & drop." },
];

export const cars = [
  {
    id: 1,
    name: "Mahindra Scorpio",
    brandKeyword: "SCORPIO",
    price: 3144,
    image: "cars/image12.png",
    transmission: "Automatic",
    seats: 5,
    hasAc: true,
    fuel: "Petrol",
    rating: 4.5,
    availableFrom: "4 Aug 2024",
    isSoldOut: true,
    location: "RS Puram, Coimbatore.",
  },
  {
    id: 2,
    name: "Maruti Swift",
    brandKeyword: "SWIFT",
    price: 1500,
    image: "cars/image13.png",
    transmission: "Manual",
    seats: 5,
    hasAc: true,
    fuel: "Petrol",
    rating: 4.2,
    availableFrom: "5 Aug 2024",
    isSoldOut: false,
    location: "Gandhipuram, Coimbatore.",
  },
  {
    id: 3,
    name: "Kia Seltos",
    brandKeyword: "SELTOS",
    price: 2200,
    image: "cars/image11.png",
    transmission: "Automatic",
    seats: 5,
    hasAc: true,
    fuel: "Petrol",
    rating: 4.7,
    availableFrom: "10 Aug 2024",
    isSoldOut: false,
    location: "Peelamedu, Coimbatore.",
  },
];

export const stats = [
  { 
    value: "₹1500", 
    label: "Avg Daily Price", 
    iconType: "price" 
  },
  { 
    value: "Swift", 
    label: "Most Popular Model", 
    iconType: "car" 
  },
  { 
    value: "₹120 per hour", 
    label: "Cheapest Rate", 
    iconType: "cheapest" 
  },
  { 
    value: "4.5", 
    label: "Avg Rating all cars", 
    iconType: "rating", 
    stars: true 
  },
];

export const whyValam = [
  {
    title: "Book with flexibility",
    description: "Filter for car offers with free cancellation, unlimited mileage, and more.",
    icon: "flexibility",
  },
  {
    title: "Well maintained cars",
    description: "Regular service & maintenance; Inspected before each trip",
    icon: "maintained",
  },
  {
    title: "Home delivery & return",
    description: "On-time doorstep service at your preferred location and time.",
    icon: "delivery",
  },
  {
    title: "Price transparency",
    description: "See the total cost up front so there are no surprises.",
    icon: "transparency",
  },
];

export const testimonials = [
  {
    name: "Suresh Kumar",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...",
    imageSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    // 5 Extra Details Added Below
    rating: 5,
    location: "RS Puram, Coimbatore",
    tripType: "Family Vacation",
    carModel: "Mahindra Scorpio",
    date: "2 days ago"
  },
  {
    name: "Raj",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...",
    imageSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
    // 5 Extra Details Added Below
    rating: 5,
    location: "Peelamedu, Coimbatore",
    tripType: "Business Trip",
    carModel: "Maruti Swift",
    date: "1 week ago"
  },
  {
    name: "Priya Sharma",
    text: "Smooth booking and a spotless Swift. Valam made our Madurai trip effortless from start to finish!",
    imageSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
    // 5 Extra Details Added Below
    rating: 4,
    location: "Gandhipuram, Coimbatore",
    tripType: "Weekend Getaway",
    carModel: "Hyundai i20",
    date: "3 days ago"
  },
  {
    name: "Anand CTR",
    text: "Excellent doorstep delivery service. The vehicle was perfectly sanitized, and the pricing was completely transparent with no hidden charges.",
    imageSrc: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&h=120&q=80",
    // 5 Extra Details Added Below
    rating: 5,
    location: "Singanallur, Coimbatore",
    tripType: "Outstation Ride",
    carModel: "Mahindra XUV700",
    date: "Yesterday"
  }
];

export const brands = [
  {
    name: "Honda",
    logoSrc: "brand/image1.png"
  },
  {
    name: "MG",
    logoSrc: "brand/image3.png"
  },
  {
    name: "Skoda",
    logoSrc: "brand/image2.png"
  },
  {
    name: "Maruti Suzuki",
    logoSrc: "brand/image4.png"
  },
  {
    name: "Tata",
    logoSrc: "brand/image61.png"
  },
  {
    name: "Toyota",
    logoSrc: "brand/image6.png"
  },
  {
    name: "Hyundai",
    logoSrc: "brand/image7.png"
  },
  {
    name: "Mahindra",
    logoSrc: "brand/image8.png"
  }
];

export const faqs = [
  {
    question: "What documents do I need to rent a car?",
    answer:
      "You need a valid driving license, government ID proof, and a security deposit as per the vehicle category. International travelers may need an International Driving Permit.",
  },
  {
    question: "Is fuel included in the rental price?",
    answer:
      "Fuel is typically not included. You receive the car with a full tank and return it full, or pay for fuel usage as per our policy.",
  },
  {
    question: "Can I extend my rental period?",
    answer:
      "Yes, extensions are subject to availability. Contact support or use the app before your drop-off time to extend.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Free cancellation up to 24 hours before pickup. Later cancellations may incur a fee depending on the booking type.",
  },
];

export const destinations = [
  {
    title: "Gedee Car Museum",
    location: "Race Course, Coimbatore, Tamil Nadu, India",
    rating: 4.5,
    image: "images/image11.png"
  },
  {
    title: "Adiyogi the source of yoga",
    location: "Ishana Vihar, Coimbatore, Tamil Nadu, India",
    rating: 4.5,
    image: "images/image12.png"
  },
  {
    title: "Vellingiri Hills",
    location: "Vellingiri hills, Coimbatore, Tamil Nadu, India",
    rating: 4.6,
    image: "images/image13.png"
  },
  {
    title: "Marudhamalai hill temple",
    location: "Marudhamalai, Coimbatore, Tamil Nadu, India",
    rating: 4.5,
    image: "images/image14.png"
  },
  {
    title: "Kovai Kondattam",
    location: "Water park in Coimbatore, Tamil Nadu, India",
    rating: 3.8,
    image: "images/image15.png"
  }
];

export const footerLinks = {
  company: [
    { label: "Home", href: "#home" },
    { label: "FAQs", href: "#faq" },
    { label: "Safety", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact Us", href: "#contact" },
  ],
};
