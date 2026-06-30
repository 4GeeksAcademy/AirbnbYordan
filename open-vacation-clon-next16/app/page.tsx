"use client";

import { useEffect, useMemo, useState } from "react";
import { FilterBar } from "@/components/FilterBar";
import { Navbar } from "@/components/Navbar";
import { PropertyCard } from "@/components/PropertyCard";
import { HomeCatalogLink } from "@/app/home/components/HomeCatalogLink";
import { HighlightsRow } from "@/app/home/components/HighlightsRow";
import { homeProperties } from "@/app/home/data";
import type { Property } from "@/types";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [properties, setProperties] = useState<Property[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setProperties(homeProperties);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const text = `${property.title} ${property.location}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase().trim());
      const matchesCategory = !category || property.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [properties, search, category]);

  return (
    <div className="min-h-screen bg-zinc-100">
      <Navbar onSearch={setSearch} />
      <FilterBar onSelectCategory={setCategory} />
      <main className="mx-auto min-h-[70vh] w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
        <HighlightsRow />
        <HomeCatalogLink />

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-72 animate-pulse rounded-2xl bg-zinc-200" />
            ))}
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} href={`/rooms/${property.id}`} />
            ))}
          </section>
        )}

        {!loading && filteredProperties.length === 0 ? (
          <p className="rounded-xl border border-zinc-200 bg-white p-6 text-center text-sm text-zinc-600">
            No encontramos resultados para tu búsqueda.
          </p>
        ) : null}
      </main>
    </div>
  );
};

export default Home;
