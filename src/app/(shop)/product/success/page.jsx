"use client";

import { FaCheckCircle } from "react-icons/fa";
import Link from "next/link";

const page = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-center items-center px-4">
      <div className="bg-white p-10 rounded-xl shadow-md flex flex-col items-center gap-6">
        <FaCheckCircle className="text-green-500 text-6xl" />
        <h2 className="text-2xl font-serif font-bold">Thank You!</h2>
        <p className="text-gray-600 text-center">
          Your order has been placed successfully.
        </p>
        <Link
          href="/"
          className="mt-4 px-6 py-3 bg-black text-white rounded-md hover:opacity-90 transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default page;
