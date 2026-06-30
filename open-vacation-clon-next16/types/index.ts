export interface Property {
  id: string;
  title: string;
  description: string;
  image: string;
  pricePerNight: number;
  rating: number;
  reviewsCount: number;
  location: string;
  category: string;
  features: string[];
}

export interface Host {
  avatar: string;
  name: string;
  yearsHosting: number;
}

export interface RoomDetail extends Property {
  host: Host;
  amenities: string[];
}
