type CatalogSortBarProps = {
  total: number;
  sortOrder: "asc" | "desc";
  onSortChange: (value: "asc" | "desc") => void;
};

export const CatalogSortBar = ({ total, sortOrder, onSortChange }: CatalogSortBarProps) => {
  return (
    <header className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-medium text-zinc-700">{total} alojamientos encontrados</p>

      <div className="flex items-center gap-3">
        <label htmlFor="sort-order" className="text-sm font-medium text-zinc-700">
          Ordenar por precio
        </label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value as "asc" | "desc")}
          className="rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-zinc-800 outline-none transition focus:border-zinc-500"
        >
          <option value="asc">Ascendente</option>
          <option value="desc">Descendente</option>
        </select>
      </div>
    </header>
  );
};
