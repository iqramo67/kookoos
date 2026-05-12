import bahari from "@/assets/branch-bahari.jpg";
import massana from "@/assets/branch-massana.jpg";
import tegeta from "@/assets/branch-tegeta.jpg";
import sinza from "@/assets/branch-sinza.jpg";
import kigamboni from "@/assets/branch-kigamboni.jpg";
import kariakoo from "@/assets/branch-kariakoo.jpg";
import goba from "@/assets/branch-goba.jpg";
import gsmMall from "@/assets/branch-gsm-mall.jpg";

export type Location = {
  id: string;
  name: string;
  area: string;
  rating: number;
  reviews: number;
  price?: string;
  service: string[];
  address?: string;
  hours: string;
  phone: string;
  quote: string;
  img: string;
};

export const locations: Location[] = [
  {
    id: "bahari",
    name: "KOOKOOS BAHARI",
    area: "Oryx Petrol Station",
    rating: 4.5,
    reviews: 59,
    price: "TSh 10–20K",
    service: ["Dine-in", "Takeaway"],
    address: "86W2+RC2, Bahari Beach",
    hours: "Open · Closes 11 pm",
    phone: "0750 950 952",
    quote: "Everything is so reasonably priced.",
    img: bahari,
  },
  {
    id: "massana",
    name: "KOOKOOS MASSANA",
    area: "Oryx Petrol Station",
    rating: 4.4,
    reviews: 20,
    service: ["Dine-in", "Takeaway"],
    hours: "Open · Closes 11 pm",
    phone: "0750 950 918",
    quote: "Quick, fresh and always crispy.",
    img: massana,
  },
  {
    id: "tegeta",
    name: "KOOKOOS TEGETA",
    area: "Shoppers Plaza",
    rating: 4.4,
    reviews: 20,
    service: ["Dine-in", "Takeaway"],
    hours: "Open · Closes 11 pm",
    phone: "0750 950 113",
    quote: "Family-friendly with great service.",
    img: tegeta,
  },
  {
    id: "sinza-mori",
    name: "KOOKOOS SINZA MORI",
    area: "Mori Road",
    rating: 4.4,
    reviews: 20,
    price: "TSh 10–20K",
    service: ["Dine-in", "Takeaway"],
    address: "66CH+6Q6, Mori Road",
    hours: "Open · Closes 11 pm",
    phone: "0750 950 918",
    quote: "Relaxing atmosphere and efficient customer service.",
    img: sinza,
  },
  {
    id: "kigamboni",
    name: "KOOKOOS KIGAMBONI",
    area: "Puma Petrol Station",
    rating: 4.5,
    reviews: 59,
    price: "TSh 20–30K",
    service: ["Dine-in", "Takeaway"],
    hours: "Open · Closes 10:30 pm",
    phone: "0750 950 901",
    quote: "Plenty of parking and a slick ordering system.",
    img: kigamboni,
  },
  {
    id: "kariakoo",
    name: "KOOKOOS KARIAKOO",
    area: "GSM Plaza",
    rating: 4.2,
    reviews: 35,
    service: ["Dine-in", "Takeaway"],
    hours: "Open · Closes 11 pm",
    phone: "0750 950 113",
    quote: "Right in the heart of the city.",
    img: kariakoo,
  },
  {
    id: "gsm-mall",
    name: "KOOKOOS GSM MALL",
    area: "GSM Mall",
    rating: 4.3,
    reviews: 28,
    service: ["Dine-in", "Takeaway"],
    hours: "Open · Closes 10 pm",
    phone: "0750 950 113",
    quote: "Easy stop while shopping at GSM Mall.",
    img: gsmMall,
  },
  {
    id: "goba",
    name: "KOOKOOS FRIED CHICKEN",
    area: "Goba Road",
    rating: 4.2,
    reviews: 35,
    service: ["Dine-in", "Takeaway", "Delivery"],
    address: "76G7+95F, Goba Rd",
    hours: "Open · Closes 11 pm",
    phone: "0750 950 113",
    quote: "Excellent customer service, amazing food, quick service.",
    img: goba,
  },
];
