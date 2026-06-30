import type { RoomDetail } from "@/types";

export const mockRooms: RoomDetail[] = [
  {
    id: "1",
    title: "Apartamento en Buenos Aires",
    description: "Ideal para una escapada urbana con excelente conectividad.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    pricePerNight: 89,
    rating: 4.9,
    reviewsCount: 27,
    location: "Obelisco, Buenos Aires",
    category: "Departamento",
    features: ["Wifi", "Aire acondicionado", "Cocina"],
    host: { avatar: "", name: "Camila", yearsHosting: 4 },
    amenities: ["Wifi", "Cocina", "Aire acondicionado", "Televisión", "Lavadora", "Zona de trabajo"],
  },
  {
    id: "2",
    title: "Estudio en Palermo Soho",
    description: "Espacio moderno y luminoso en una zona vibrante.",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80",
    pricePerNight: 74,
    rating: 4.7,
    reviewsCount: 19,
    location: "Palermo Soho, Buenos Aires",
    category: "Estudio",
    features: ["Wifi", "Smart TV", "Lavarropas"],
    host: { avatar: "", name: "Lucas", yearsHosting: 2 },
    amenities: ["Wifi", "Cocina", "Televisión", "Lavadora", "Secador", "Check-in autónomo"],
  },
  {
    id: "3",
    title: "Loft en Recoleta",
    description: "Diseño elegante con excelente acceso a restaurantes.",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    pricePerNight: 122,
    rating: 4.8,
    reviewsCount: 41,
    location: "Recoleta, Buenos Aires",
    category: "Loft",
    features: ["Balcón", "Wifi", "Cocina"],
    host: { avatar: "", name: "Sofía", yearsHosting: 6 },
    amenities: ["Wifi", "Cocina", "Aire acondicionado", "Balcón", "Ascensor", "Zona de trabajo"],
  },
];

export const getRoomById = (id: string) => {
  return mockRooms.find((room) => room.id === id) ?? mockRooms[0];
};
