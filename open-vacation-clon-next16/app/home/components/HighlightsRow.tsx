import { HeartIcon } from "@/components/icons/AirbnbIcons";
import { highlights } from "@/app/home/data";

export const HighlightsRow = () => {
  return (
    <div className="mb-16 flex w-full items-center gap-3 overflow-x-auto md:justify-between">
      {highlights.map((item) => (
        <div key={item} className="flex min-w-fit items-center gap-3">
          <div className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm">
            Favorito entre huespedes
          </div>
          <HeartIcon className="h-6 w-6 text-zinc-500" />
        </div>
      ))}
    </div>
  );
};
