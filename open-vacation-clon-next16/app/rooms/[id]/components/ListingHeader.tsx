import { StarIcon } from "@/components/icons/AirbnbIcons";

type ListingHeaderProps = {
  title: string;
  rating: number;
  reviewsCount: number;
  location: string;
};

export const ListingHeader = ({
  title,
  rating,
  reviewsCount,
  location,
}: ListingHeaderProps) => {
  return (
    <section className="space-y-2">
      <h1 className="text-2xl font-semibold text-zinc-900 sm:text-3xl">{title}</h1>
      <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-700">
        <span className="flex items-center gap-1 font-semibold">
          <StarIcon className="h-4 w-4" />
          {rating.toFixed(1)}
        </span>
        <span>·</span>
        <span className="underline">{reviewsCount} reseñas</span>
        <span>·</span>
        <span className="text-gray-500">{location}</span>
      </div>
    </section>
  );
};
