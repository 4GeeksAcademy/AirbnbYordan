import type { Property } from "@/types";

export const homeProperties: Property[] = [
  {
    id: "1",
    title: "Loft frente al mar",
    description: "Vista directa al océano.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    pricePerNight: 140,
    rating: 4.8,
    reviewsCount: 212,
    location: "Málaga",
    category: "Playa",
    features: ["Wifi", "Piscina"],
  },
  {
    id: "2",
    title: "Apartamento en Buenos Aires",
    description: "Apartamento amplio con luz natural.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    pricePerNight: 89,
    rating: 4.9,
    reviewsCount: 27,
    location: "Obelisco Premium",
    category: "Mansiones",
    features: ["Wifi", "Aire acondicionado", "Cocina"],
  },
  {
    id: "3",
    title: "Estudio en Palermo Soho",
    description: "Estudio moderno y luminoso.",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    pricePerNight: 74,
    rating: 4.7,
    reviewsCount: 19,
    location: "Palermo",
    category: "Tendencias",
    features: ["Wifi", "Smart TV", "Lavarropas"],
  },
  {
    id: "4",
    title: "Loft en Recoleta",
    description: "Loft elegante cerca de restaurantes.",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
    pricePerNight: 122,
    rating: 4.8,
    reviewsCount: 41,
    location: "Recoleta",
    category: "Diseño",
    features: ["Balcón", "Wifi", "Cocina"],
  },
];

export const highlights = [1, 2, 3, 4, 5];
