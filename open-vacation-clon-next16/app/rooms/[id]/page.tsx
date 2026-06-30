"use client";

import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import type { RoomDetail } from "@/types";
import { AmenitiesGrid } from "./components/AmenitiesGrid";
import { BookingCard } from "./components/BookingCard";
import { HostInfo } from "./components/HostInfo";
import { ListingHeader } from "./components/ListingHeader";
import { PhotoGallery } from "./components/PhotoGallery";
import { photoPool } from "./components/photoPool";
import { RoomBreadcrumb } from "./components/RoomBreadcrumb";
import { RoomPageSkeleton } from "./components/RoomPageSkeleton";
import { getRoomById } from "./components/mockRooms";

const RoomsDetailPage = () => {
  const params = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [room, setRoom] = useState<RoomDetail | null>(null);

  useEffect(() => {
    setLoading(true);
    const timeoutId = setTimeout(() => {
      setRoom(getRoomById(params.id));
      setLoading(false);
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [params.id]);

  const galleryImages = useMemo(() => {
    if (!room?.image) return photoPool;
    return [room.image, ...photoPool];
  }, [room?.image]);

  if (loading || !room) {
    return <RoomPageSkeleton />;
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar onSearch={() => {}} />

      <main className="px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <RoomBreadcrumb title={room.title} />

          <PhotoGallery images={galleryImages} title={room.title} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] md:items-start">
            <div className="space-y-6">
              <ListingHeader
                title={room.title}
                rating={room.rating}
                reviewsCount={room.reviewsCount}
                location={room.location}
              />
              <HostInfo name={room.host.name} yearsHosting={room.host.yearsHosting} />
              <AmenitiesGrid amenities={room.amenities} />
            </div>

            <div className="md:sticky md:top-6">
              <BookingCard pricePerNight={room.pricePerNight} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RoomsDetailPage;
