export const CatalogMap = () => {
  return (
    <div className="h-64 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md md:sticky md:top-6 md:h-[calc(100vh-6rem)]">
      <iframe
        title="Mapa de alojamientos en Buenos Aires"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-58.5617%2C-34.7054%2C-58.3272%2C-34.5187&layer=mapnik&marker=-34.6037%2C-58.3816"
        className="h-full w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};
