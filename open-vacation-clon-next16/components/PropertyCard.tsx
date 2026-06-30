import Link from "next/link";
import Image from "next/image";
import { HeartIcon, StarIcon } from "@/components/icons/AirbnbIcons";
import type { Property } from "@/types";

type PropertyCardProps = {
  property: Property;
  href?: string;
};

const PropertyCardContent = ({ property }: { property: Property }) => {
  return (
    <article className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="relative h-52 w-full bg-zinc-200">
        <button
          type="button"
          aria-label="Guardar como favorito"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-zinc-700 shadow-md transition hover:bg-white"
        >
          <HeartIcon className="h-4 w-4" />
        </button>
        {property.image ? (
          <Image
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover"
            width={1200}
            height={800}
          />
        ) : (
          <div className="h-full w-full animate-pulse bg-zinc-300" />
        )}
      </div>

      <div className="space-y-2 p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-zinc-900">
          {property.title}
        </h3>
        <p className="line-clamp-1 text-sm text-gray-500">{property.location}</p>

        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-zinc-900">
            ${property.pricePerNight} <span className="font-normal">/ noche</span>
          </p>
          <p className="flex items-center gap-1 text-sm font-medium text-zinc-800">
            <StarIcon className="h-4 w-4" />
            {property.rating.toFixed(1)} ({property.reviewsCount})
          </p>
        </div>
      </div>
    </article>
  );
};

export const PropertyCard = ({ property, href }: PropertyCardProps) => {
  if (!href) {
    return <PropertyCardContent property={property} />;
  }

  return (
    <Link href={href} className="block transition hover:-translate-y-0.5 hover:shadow-md">
      <PropertyCardContent property={property} />
    </Link>
  );
};
