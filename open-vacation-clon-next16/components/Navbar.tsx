"use client";

import { useState } from "react";
import { NavbarSearchBar } from "@/components/navbar/NavbarSearchBar";
import { NavbarTop } from "@/components/navbar/NavbarTop";

type NavbarProps = {
  onSearch: (query: string) => void;
};

export const Navbar = ({ onSearch }: NavbarProps) => {
  const [query, setQuery] = useState("");

  const handleChange = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-gray-200 bg-white/95 px-4 pt-3 backdrop-blur md:px-8 md:pt-5">
      <div className="mx-auto w-full max-w-7xl">
        <NavbarTop />
        <NavbarSearchBar query={query} onChange={handleChange} />
      </div>
    </header>
  );
};
