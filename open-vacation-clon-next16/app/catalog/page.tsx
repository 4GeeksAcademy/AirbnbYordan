"use client";

import { useMemo, useState } from "react";
import { CatalogMap } from "@/app/catalog/components/CatalogMap";
import { CatalogSortBar } from "@/app/catalog/components/CatalogSortBar";
import { catalogProperties } from "@/app/catalog/data";
import { FilterBar } from "@/components/FilterBar";
import { Navbar } from "@/components/Navbar";
import { PropertyCard } from "@/components/PropertyCard";

type SortOrder = "asc" | "desc";

const CatalogPage = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filteredProperties = useMemo(() => {
    return catalogProperties.filter((property) => {
      const text = `${property.title} ${property.location}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase().trim());
      const matchesCategory = !category || property.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const sortedProperties = useMemo(() => {
    return [...filteredProperties].sort((a, b) => {
      if (sortOrder === "asc") {
        return a.pricePerNight - b.pricePerNight;
      }
      return b.pricePerNight - a.pricePerNight;
    });
  }, [filteredProperties, sortOrder]);

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar onSearch={setSearch} />
      <FilterBar onSelectCategory={setCategory} />

      <main className="px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto w-full max-w-7xl space-y-6">
          <CatalogSortBar
            total={sortedProperties.length}
            sortOrder={sortOrder}
            onSortChange={(value) => setSortOrder(value)}
          />

          <section className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] md:items-start">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {sortedProperties.map((property) => (
                <PropertyCard key={property.id} property={property} href={`/rooms/${property.id}`} />
              ))}
            </div>

            <CatalogMap />
          </section>

          {sortedProperties.length === 0 ? (
            <p className="rounded-xl border border-gray-200 bg-white p-5 text-center text-sm text-gray-500">
              No encontramos resultados para estos filtros.
            </p>
          ) : null}
        </div>
      </main>
    </div>
  );
};

export default CatalogPage;
