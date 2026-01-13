"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import arrival1 from "../../../../../public/image/arrival-1.webp";

const productsData = [
  { id: 1, name: "Premium Jacket", price: 200, category: "Men" },
  { id: 2, name: "Stylish Hoodie", price: 150, category: "Women" },
  { id: 3, name: "Casual Shirt", price: 120, category: "Men" },
  { id: 4, name: "Modern Dress", price: 180, category: "Women" },
  { id: 5, name: "Classic Sneakers", price: 220, category: "Shoes" },
  { id: 6, name: "Leather Bag", price: 260, category: "Accessories" },
];

const Page = () => {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  const filteredProducts = productsData
    .filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-16 px-2 ">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[260px_1fr] gap-10">
        {/* Sidebar Filters */}
        <aside className="bg-white p-6 rounded-xl shadow-md h-fit">
          <h3 className="font-semibold text-lg mb-4">Filters</h3>

          {/* Category */}
          <div className="mb-6">
            <p className="font-medium mb-2">Category</p>
            {["All", "Men", "Women", "Shoes", "Accessories"].map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2 mb-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="category"
                  checked={category === cat}
                  onChange={() => setCategory(cat)}
                  className="accent-black"
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>

          {/* Price Sort */}
          <div>
            <p className="font-medium mb-2">Sort by Price</p>
            <select
              onChange={(e) => setSort(e.target.value)}
              className="w-full border p-2 rounded-md"
            >
              <option value="">Default</option>
              <option value="low">Low to High</option>
              <option value="high">High to Low</option>
            </select>
          </div>
        </aside>

        {/* Products Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold">All Products</h2>

            {/* 🔍 Search Input */}
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border px-4 py-2 rounded-md w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <p className="text-gray-500">{filteredProducts.length} Items</p>
          </div>

          {/* Product Cards */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3  gap-6">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="w-full bg-white p-4 rounded-md shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <span className="py-1 px-3 bg-[#ECE9E2] rounded-md uppercase text-sm font-medium">
                  New
                </span>
                <div>
                  <Image src={arrival1} alt="home" className="w-full h-full" />
                </div>
                <h2 className="font-sans text-xs font-medium tracking-wider uppercase md:truncate md:overflow-hidden md:text-sm md:text-ellipsis">
                  Men's Cruiser
                </h2>
                <p className="truncate text-xs tracking-wider text-ellipsis md:text-sm">
                  Verdant Green
                </p>
                <div className="w-full flex items-center justify-between mt-4">
                  <div className="w-[1.7rem] h-[1.7rem] border border-black rounded-full p-1">
                    <div className="w-full h-full border border-black rounded-full bg-[#DBD4C8]"></div>
                  </div>

                  <span className="font-sans text-sm font-medium tracking-wider uppercase">
                    $145
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              No products found
            </div>
          )}

          {/* Pagination UI */}
          <div className="flex justify-center mt-12 gap-2">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className="w-10 h-10 border rounded-md hover:bg-black hover:text-white transition"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
