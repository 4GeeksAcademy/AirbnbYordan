import { ChevronLeftIcon, ChevronRightIcon, HeartIcon } from "@/components/icons/AirbnbIcons";

type GalleryControlsProps = {
  onPrev: () => void;
  onNext: () => void;
};

export const GalleryControls = ({ onPrev, onNext }: GalleryControlsProps) => {
  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-zinc-800 shadow-md transition hover:bg-white"
        aria-label="Foto anterior"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={onNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-zinc-800 shadow-md transition hover:bg-white"
        aria-label="Foto siguiente"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>

      <button
        type="button"
        className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-zinc-700 shadow-md transition hover:bg-white"
        aria-label="Guardar alojamiento"
      >
        <HeartIcon className="h-4 w-4" />
      </button>
    </>
  );
};
