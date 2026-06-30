type AmenitiesGridProps = {
  amenities: string[];
};

const AmenityIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-zinc-700" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AmenitiesGrid = ({ amenities }: AmenitiesGridProps) => {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-zinc-900">Servicios</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {amenities.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3">
            <AmenityIcon />
            <span className="text-sm font-medium text-zinc-800">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
