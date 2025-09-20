"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function Filters() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Controlled inputs with default values from URL
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("min") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("max") || "");
  const [search, setSearch] = useState(searchParams.get("q") || "");

  const applyFilters = () => {
    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (minPrice) params.set("min", minPrice);
    if (maxPrice) params.set("max", maxPrice);
    if (search) params.set("q", search);

    router.push(`/shop?${params.toString()}`);
  };

  return (
    <aside className="space-y-4 p-4 border rounded-lg">
      <div>
        <label className="block text-sm font-medium">Search</label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded p-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="">All</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      <div className="flex space-x-2">
        <input
          type="number"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="w-1/2 border rounded p-2"
        />
        <input
          type="number"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-1/2 border rounded p-2"
        />
      </div>

      <button
        onClick={applyFilters}
        className="w-full bg-primary text-white rounded p-2"
      >
        Apply
      </button>
    </aside>
  );
}
