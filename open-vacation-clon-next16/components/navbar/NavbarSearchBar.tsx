import { SearchIcon } from "@/components/icons/AirbnbIcons";

type NavbarSearchBarProps = {
  query: string;
  onChange: (value: string) => void;
};

export const NavbarSearchBar = ({ query, onChange }: NavbarSearchBarProps) => {
  return (
    <div className="mx-auto mb-4 flex max-w-4xl items-center rounded-full border border-gray-300 bg-white pl-3 shadow-md md:mb-6 md:pl-6">
      <div className="min-w-0 flex-1 border-r border-gray-200 py-3 pr-3 md:py-2 md:pr-6">
        <p className="text-xs font-semibold text-zinc-900">Dónde</p>
        <input
          value={query}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Explora destinos"
          className="w-full bg-transparent text-sm text-gray-500 outline-none"
        />
      </div>
      <button type="button" className="hidden border-r border-gray-200 px-6 py-3 text-left transition hover:bg-gray-50 md:block">
        <p className="text-xs font-semibold text-zinc-900">Fechas</p>
        <p className="text-sm text-gray-500">Agrega fechas</p>
      </button>
      <button type="button" className="hidden px-6 py-3 text-left transition hover:bg-gray-50 md:block">
        <p className="text-xs font-semibold text-zinc-900">Quien</p>
        <p className="text-sm text-gray-500">Cuántos?</p>
      </button>
      <button type="button" className="mr-2 rounded-full bg-rose-500 p-3 text-white transition hover:bg-rose-600 md:mr-3">
        <SearchIcon className="h-4 w-4" />
      </button>
    </div>
  );
};
