"use client";

import Image from "next/image";
import { useState } from "react";
import { GalleryControls } from "./GalleryControls";
import { GalleryDots } from "./GalleryDots";

type PhotoGalleryProps = {
  images: string[];
  title: string;
};

export const PhotoGallery = ({ images, title }: PhotoGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <section className="space-y-3">
      <div className="relative h-64 overflow-hidden rounded-xl bg-zinc-200 sm:h-80 md:h-[26rem]">
        <Image
          src={images[activeIndex]}
          alt={`${title} - foto ${activeIndex + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 70vw"
          priority
        />
        <GalleryControls onPrev={prev} onNext={next} />
      </div>

      <GalleryDots images={images} activeIndex={activeIndex} onSelect={setActiveIndex} />

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={prev}
          className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-gray-50"
        >
          Anterior
        </button>
        <p className="text-sm text-gray-500">
          {activeIndex + 1} / {images.length}
        </p>
        <button
          type="button"
          onClick={next}
          className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-gray-50"
        >
          Siguiente
        </button>
      </div>
    </section>
  );
};
