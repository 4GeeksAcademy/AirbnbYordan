type GalleryDotsProps = {
  images: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export const GalleryDots = ({ images, activeIndex, onSelect }: GalleryDotsProps) => {
  return (
    <div className="flex items-center justify-center gap-2">
      {images.map((image, index) => (
        <button
          key={`${image}-${index}`}
          type="button"
          onClick={() => onSelect(index)}
          aria-label={`Ir a foto ${index + 1}`}
          className={`h-1.5 rounded-full transition ${activeIndex === index ? "w-6 bg-zinc-900" : "w-3 bg-zinc-300"}`}
        />
      ))}
    </div>
  );
};
