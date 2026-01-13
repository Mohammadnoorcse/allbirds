"use client";

import Link from "next/link";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const page = () => {
  return (
       <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-24">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md flex flex-col gap-6">

        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold">Create Account</h2>
          <p className="text-gray-500 text-sm mt-1">
            Join us and start shopping
          </p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-4">
          <div className="relative">
            <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pl-10 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full pl-10 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full pl-10 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <label className="flex items-start gap-2 text-sm text-gray-500">
            <input type="checkbox" className="accent-black mt-1" required />
            I agree to the{" "}
            <span className="text-black font-medium cursor-pointer">
              Terms & Conditions
            </span>
          </label>

          <button className="w-full bg-black text-white py-3 rounded-md font-medium hover:opacity-90 transition">
            Create Account
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-black font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default page
