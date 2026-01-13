"use client";

import { useState } from "react";
import Imagegallery from "@/components/ui/frontend/product/Imagegallery";
import RelativeProduct from "@/components/ui/frontend/product/RelativeProduct";
import { FaStar } from "react-icons/fa";
import Image from "next/image";
import arrival1 from "../../../../../public/image/arrival-1.webp";

const Page = () => {
  const [activeSize, setActiveSize] = useState("M");
  const [activeColor, setActiveColor] = useState(0);

  return (
    <div className="w-full bg-[#ECE9E2] pt-24 px-3">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

        {/* LEFT */}
        <div className="w-full lg:w-1/2">
          <Imagegallery />
        </div>

        {/* RIGHT */}
        <div className="w-full lg:w-1/2 lg:sticky lg:top-24 h-fit">
          <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm flex flex-col gap-5">

            <p className="font-mono text-xs tracking-[0.3em] uppercase text-gray-500">
              Jony Lewis Anyday
            </p>

            <h2 className="font-serif text-2xl md:text-3xl leading-snug">
              Lorem Ipsum Generators to Spice Up Your Designs
            </h2>

            {/* Price */}
            <div className="flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <del className="text-gray-400">$400</del>
                <span className="text-2xl font-bold">$200</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">12,000 Sold</span>
                <FaStar className="text-[#E8B42B]" />
                <span className="font-semibold">4.5</span>
              </div>
            </div>

            <div className="border-b border-dashed" />

            {/* Description */}
            <p className="text-sm text-gray-500 leading-relaxed">
              Lorem ipsum is placeholder text used in design to demonstrate layout,
              typography, and spacing.
            </p>

            {/* Size */}
            <div>
              <h3 className="font-semibold mb-2">Size</h3>
              <div className="flex gap-2">
                {["S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setActiveSize(size)}
                    className={`px-4 py-1 rounded-md border text-sm transition
                      ${activeSize === size
                        ? "bg-black text-white border-black"
                        : "hover:border-black"}
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <h3 className="font-semibold mb-2">Color</h3>
              <div className="flex gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <button
                    key={i}
                    onClick={() => setActiveColor(i)}
                    className={`p-1 rounded-md border transition
                      ${activeColor === i ? "border-black" : ""}
                    `}
                  >
                    <Image src={arrival1} alt="color" className="w-10 h-10" />
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 mt-4">
              <button className="flex-1 bg-black text-white py-3 rounded-md hover:opacity-90">
                Add to Cart
              </button>
              <button className="flex-1 border border-black py-3 rounded-md hover:bg-black hover:text-white">
                Buy Now
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="max-w-7xl mx-auto mt-20">
        <h2 className="font-serif text-3xl text-center mb-6">
          Related Products
        </h2>
        <RelativeProduct />
      </div>
    </div>
  );
};

export default Page;
