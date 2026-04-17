export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  imageAlt: string;
  description: string;
  stock: number;
  reviews: Review[];
  features: string[];
}

export const STORE_REVIEWS = [
  { author: "Avinash Bagul", rating: 5, text: "A very good place to purchase Helmet and Fitness Equipments. The staff is really helpful.", date: "5 years ago" },
  { author: "Gimbrat G", rating: 5, text: "Champion sports shop located on Ferguson college road... is a perfect choice when it comes to your sports accessories and helmets.", date: "a year ago" },
  { author: "vrajratna parmar", rating: 5, text: "This shop has given me best cricket items and the kind of quality in material I need the most.", date: "4 months ago" }
];

export const PRODUCTS: Product[] = [
  {
    id: "bat-1",
    name: "Champion Pro English Willow Cricket Bat",
    category: "cricket",
    price: 14500,
    originalPrice: 18000,
    image: "https://images.unsplash.com/photo-1593341646782-e0be103328ce?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Premium English Willow Cricket Bat",
    description: "Handcrafted English Willow suitable for professional play. Features a thick profile with a highly responsive sweet spot.",
    stock: 5,
    features: ["Grade 1 English Willow", "Weight: 1160-1200g", "Fitted with premium cane handle", "Includes padded bat cover"],
    reviews: [
      { author: "Rahul D.", rating: 5, text: "Amazing balance and punch. Worth every rupee.", date: "2 weeks ago" }
    ]
  },
  {
    id: "racket-1",
    name: "AeroStrike Pro Carbon Badminton Racket",
    category: "badminton",
    price: 4200,
    originalPrice: 5500,
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a631d6?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Carbon Fiber Badminton Racket",
    description: "Ultra-light carbon fiber badminton racket designed for aggressive smashers and precise drops.",
    stock: 12,
    features: ["Full Carbon Graphite", "Weight: 82g (4U)", "Isometric head shape", "Pre-strung at 26 lbs"],
    reviews: [
      { author: "Sneha K.", rating: 4, text: "Very light and powerful, though the grip could be better.", date: "1 month ago" }
    ]
  },
  {
    id: "helmet-1",
    name: "SafeGuard Elite Sports Helmet",
    category: "helmets",
    price: 2100,
    image: "https://images.unsplash.com/photo-1558227063-bd4cd05ae237?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Matte Black Sports Helmet",
    description: "Aero-dynamically designed safety helmet suitable for cycling and other extreme sports. High-impact ABS shell.",
    stock: 3,
    features: ["ABS outershell", "EPS impact absorption liner", "Adjustable dial fit system", "14 ventilation channels"],
    reviews: [
      { author: "Karan P.", rating: 5, text: "Saved my head during a minor fall. Highly recommend.", date: "5 months ago" }
    ]
  },
  {
    id: "tennis-1",
    name: "Tournament Grade Tennis Balls (Pack of 3)",
    category: "tennis",
    price: 650,
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Yellow Tennis Balls",
    description: "Premium pressurized tennis balls suitable for all court surfaces. Extra duty felt for durability.",
    stock: 50,
    features: ["Pressurized core", "Extra Duty felt", "High visibility yellow", "ITF Approved"],
    reviews: []
  },
  {
    id: "fitness-1",
    name: "Adjustable Cast Iron Dumbbell Set (20kg)",
    category: "fitness",
    price: 3500,
    originalPrice: 4200,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop",
    imageAlt: "Cast Iron Dumbbell Set",
    description: "Versatile 20kg dumbbell set with spinlock collars. Perfect for home gym workouts.",
    stock: 8,
    features: ["4 x 2.5kg plates", "4 x 1.25kg plates", "4 x 0.5kg plates", "2 x 14-inch chrome bars", "Cast iron with rust-resistant finish"],
    reviews: [
      { author: "Vikas M.", rating: 4, text: "Good quality iron, collars stay tight during workouts.", date: "1 week ago" }
    ]
  }
];
