import Image from "next/image";
import { FaCreditCard, FaTruck, FaLock } from "react-icons/fa";
import arrival1 from "../../../../../public/image/arrival-1.webp";
import Link from "next/link";

const page = () => {
  return (
     <div className="bg-gray-50 min-h-screen py-16 px-4 md:px-8 lg:px-16 pt-24">
      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-2 gap-10">

        {/* Left: Form */}
        <div className="bg-white p-8 rounded-xl shadow-md">
          
          {/* Step Indicator */}
          <div className="flex items-center gap-4 mb-8">
            {["Shipping", "Payment", "Review"].map((step, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center 
                  ${idx === 0 ? "bg-black text-white" : "bg-gray-200 text-gray-500"}`}>
                  {idx + 1}
                </div>
                <span className={`${idx === 0 ? "font-bold" : "text-gray-500"}`}>
                  {step}
                </span>
              </div>
            ))}
          </div>

          {/* Billing & Shipping */}
          <h2 className="font-semibold text-xl mb-4">Billing & Shipping</h2>
          <div className="grid gap-4 mb-6">
            <input type="text" placeholder="Full Name" className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
            <input type="email" placeholder="Email Address" className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
            <input type="text" placeholder="Phone Number" className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
            <input type="text" placeholder="Address" className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
            <div className="flex gap-4">
              <input type="text" placeholder="City" className="flex-1 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
              <input type="text" placeholder="ZIP Code" className="flex-1 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
            </div>
          </div>

          {/* Payment */}
          <h2 className="font-semibold text-xl mb-4">Payment</h2>
          <div className="flex flex-col gap-3 mb-6">
            <label className="flex items-center gap-3 p-3 border rounded-md hover:border-black cursor-pointer transition">
              <input type="radio" name="payment" className="accent-black" />
              <FaCreditCard />
              <span>Credit/Debit Card</span>
            </label>
            <label className="flex items-center gap-3 p-3 border rounded-md hover:border-black cursor-pointer transition">
              <input type="radio" name="payment" className="accent-black" />
              <FaTruck />
              <span>Cash on Delivery</span>
            </label>
          </div>

          {/* Place Order */}
          <button className="w-full bg-black text-white py-3 rounded-md font-medium text-lg hover:opacity-90 transition flex items-center justify-center gap-2">
            <Link href="/product/success" className="w-full flex gap-2 items-center justify-center"><FaLock />
            Place Order Securely</Link>
          </button>
        </div>

        {/* Right: Sticky Order Summary */}
        <div className="bg-white p-8 rounded-xl shadow-md lg:sticky lg:top-28 flex flex-col gap-6">
          <h2 className="font-serif text-2xl font-bold mb-4">Your Order</h2>

          {[1,2].map((item) => (
            <div key={item} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Image src={arrival1} alt="Product" className="w-16 h-16 object-cover rounded"/>
                <div>
                  <p className="font-semibold">Product {item}</p>
                  <p className="text-gray-500 text-sm">Qty: 1 | Size: M</p>
                </div>
              </div>
              <p className="font-bold text-gray-900">$200</p>
            </div>
          ))}

          <div className="border-t border-gray-300"></div>

          {/* Totals */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span>$400</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Shipping</span>
              <span>$20</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-lg">
              <span>Total</span>
              <span>$420</span>
            </div>
          </div>

          {/* Promo Code */}
          <div className="flex gap-2 mt-4">
            <input type="text" placeholder="Promo Code" className="flex-1 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
            <button className="bg-black text-white px-4 rounded-md font-medium hover:opacity-90 transition">Apply</button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default page
