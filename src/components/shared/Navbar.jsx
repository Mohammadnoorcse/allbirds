"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import logo from "../../../public/image/logo.png";
import dropdown1 from "../../../public/image/dropdownimg.webp";
import dropdown2 from "../../../public/image/dropdownimg-2.webp";
import paypal from "../../../public/image/PayPal.svg";
import shoppay from "../../../public/image/ShopPay.svg";
import amazon from "../../../public/image/Amazon.svg";

import { CiSearch, CiUser, CiShoppingBasket } from "react-icons/ci";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { CiMenuBurger } from "react-icons/ci";

const Navbar = () => {
   const [activeMenu, setActiveMenu] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 🔹 MOBILE SIDEBAR
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSidebarCategory, setActiveSidebarCategory] = useState(null);

  const dropdownRef = useRef(null);
  const cartRef = useRef(null);
  const sidebarRef = useRef(null);

  // click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
      if (cartRef.current && !cartRef.current.contains(e.target)) {
        setIsCartOpen(false);
      }
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setIsSidebarOpen(false);
        setActiveSidebarCategory(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 10) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <>
      {/* NAVBAR */}
      <div className={`w-full flex justify-center transition-all duration-300 z-40
  ${isScrolled ? "fixed top-0 shadow-md bg-white" : "absolute top-15 bg-transparent"}`}>
        <div className="w-[98%] bg-white py-2 px-2 shadow rounded-md flex justify-between items-center">
          {/* mobaile menubar */}
          <CiMenuBurger  className="cursor-pointer lg:hidden block" onClick={() => setIsSidebarOpen(true)}/>

          {/* LEFT */}
          <Link href="/" className="w-[5rem]">
            <Image src={logo} alt="logo" priority />
          </Link>

          {/* MIDDLE */}
          <div className="lg:flex hidden items-center gap-6 ">
            {["men", "women", "sale"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveMenu(activeMenu === item ? null : item)}
                className="text-sm uppercase font-medium"
              >
                {item}
              </button>
            ))}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3 text-lg">
            <Link href="/product/all" className="group relative">
              <CiSearch />
              <div className="absolute top-5 p-1 border border-black text-[12px] bg-white group-hover:opacity-100 opacity-0">
                {" "}
                Search{" "}
              </div>
            </Link>
            <Link href="/login" className="group relative">
              <CiUser />
              <div className="absolute top-5 p-1 border border-black text-[12px] bg-white group-hover:opacity-100 opacity-0">
                {" "}
                Account{" "}
              </div>
            </Link>
            <Link href="/contact" className="group relative">
              <IoIosHelpCircleOutline />
              <div className="absolute top-5 p-1 border border-black text-[12px] bg-white group-hover:opacity-100 opacity-0">
                {" "}
                Help
              </div>
            </Link>
            <div
              href="#"
              className="group relative"
              onClick={() => setIsCartOpen(true)}
            >
              <CiShoppingBasket />
              <div className="absolute top-5 right-0 p-1 border border-black text-[12px] bg-white group-hover:opacity-100 opacity-0">
                {" "}
                View cart{" "}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DROPDOWN */}
      <div
        ref={dropdownRef}
        className={`
          fixed top-[7rem] left-0 w-full bg-[#ece9e2] z-40
          transition-all duration-500 ease-in-out
          ${
            activeMenu
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-8 invisible"
          }
        `}
      >
        <div className="w-full flex justify-center">
          <div className="w-[98%] grid grid-cols-4 gap-6 py-10">
            {/* LINKS */}
            <div className="flex flex-col gap-2 text-[12px] uppercase text-[#575757]">
              <Link href="#">New Arrivals</Link>
              <Link href="#">Bestsellers</Link>
              <Link href="#">$100 and Under</Link>
              <Link href="#">Seasonal Styles</Link>
            </div>

            <div className="flex flex-col gap-2 text-[12px] uppercase text-[#575757]">
              <Link href="#">Shop All</Link>
              <Link href="#">Sneakers</Link>
              <Link href="#">Slip Ons</Link>
              <Link href="#">High Tops</Link>
            </div>

            <div className="flex flex-col gap-2 text-[12px] uppercase text-[#575757]">
              <Link href="#">Tree Runner</Link>
              <Link href="#">Wool Runner</Link>
              <Link href="#">Tree Dasher</Link>
              <Link href="#">Wool Cruiser</Link>
            </div>

            {/* IMAGES */}
            <div className="flex gap-3">
              <div className="w-1/2 relative overflow-hidden rounded-md">
                <Image
                  src={dropdown2}
                  alt=""
                  className="transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute bottom-2 left-2 text-white font-medium">
                  Varsity Collection
                </span>
              </div>

              <div className="w-1/2 relative overflow-hidden rounded-md">
                <Image
                  src={dropdown1}
                  alt=""
                  className="transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute bottom-2 left-2 text-white font-medium">
                  New Arrivals
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* cart side */}

      <div className={` fixed inset-0 bg-black/30 z-40 transition-opacity ${
          isCartOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div ref={cartRef} className={` fixed top-0 right-0 w-[25rem] h-screen bg-white z-50 p-4 transition-transform duration-500 ease-in-out
          ${isCartOpen ? "translate-x-0" : "translate-x-full"}
        `}>
          <div className="w-full flex justify-between items-center">
            <span className="text-base font-medium ">Cart(0)</span>
            <span className="text-sm text-[#575757]">
              Spend $75 more to earn free shipping!
            </span>
            <span className="text-sm font-bold cursor-pointer"  onClick={() => setIsCartOpen(false)}>X</span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#ECE9E2] my-4"></div>

          {/* items */}

          <div className="flex flex-col gap-4 border-b border-gray-200 pb-2 mt-2">
            <div className="flex gap-4 items-center justify-between">
              <div className="flex gap-3">
                <div className="w-[3rem]">
                  <Image
                    src={dropdown1}
                    alt=""
                    className="rounded-md transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium">
                    Women's Varsity Cruiser
                  </span>
                  <p className="font-regular text-light-charcoal truncate text-xs text-[#575757] ">
                    Mushroom (Medium Gum Sole)
                  </p>
                  <p className="text-light-charcoal truncate text-xs text-[#575757] ">
                    Size: 5
                  </p>
                  <span className="font-regular text-light-charcoal truncate text-xs text-[#575757] cursor-pointer underline">
                    Remove
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <span className="text-base font-bold text-end">$150</span>

                <div className="w-[8rem] border border-[black] rounded-full flex justify-between items-center px-2">
                  <span className="cursor-pointer">+</span>
                  <span className="cursor-pointer">0</span>
                  <span className="cursor-pointer">-</span>
                </div>
              </div>
            </div>
          </div>
          {/* items-2 */}
          <div className="flex flex-col gap-4 border-b border-gray-200 pb-2 mt-2">
            <div className="flex gap-4 items-center justify-between">
              <div className="flex gap-3">
                <div className="w-[3rem]">
                  <Image
                    src={dropdown1}
                    alt=""
                    className="rounded-md transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium">
                    Women's Varsity Cruiser
                  </span>
                  <p className="font-regular text-light-charcoal truncate text-xs text-[#575757] ">
                    Mushroom (Medium Gum Sole)
                  </p>
                  <p className="text-light-charcoal truncate text-xs text-[#575757] ">
                    Size: 5
                  </p>
                  <span className="font-regular text-light-charcoal truncate text-xs text-[#575757] cursor-pointer underline">
                    Remove
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <span className="text-base font-bold text-end">$150</span>

                <div className="w-[8rem] border border-[black] rounded-full flex justify-between items-center px-2">
                  <span className="cursor-pointer">+</span>
                  <span className="cursor-pointer">0</span>
                  <span className="cursor-pointer">-</span>
                </div>
              </div>
            </div>
          </div>

          {/* checkout */}
          <div className="w-[92%]  absolute bottom-14 py-2">
            <div className="w-full py-2 bg-black rounded-full text-center text-white ">
              <Link href="/product/checkout">Checkout</Link>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <Link
                href="/"
                className="w-full py-2 rounded-full bg-amber-200 flex justify-center items-center"
              >
                <Image src={amazon} alt="" className="w-20" />
              </Link>
              <Link
                href="/"
                className="w-full py-2 rounded-full bg-amber-300 flex justify-center items-center"
              >
                <Image src={paypal} alt="" className="w-20" />
              </Link>
              <Link
                href="/"
                className="w-full py-2 rounded-full bg-blue-500 flex justify-center items-center"
              >
                <Image src={shoppay} alt="" className="w-20" />
              </Link>
            </div>
          </div>
        </div>
      </div>


      {/* side bar */}

      {/* ================= MOBILE SIDEBAR OVERLAY ================= */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity
        ${isSidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* ================= MOBILE SIDEBAR ================= */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 left-0 w-[85%] h-full bg-[#ece9e2] z-50
        transition-transform duration-500 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-5">

          {/* HEADER */}
          <div className="flex justify-between mb-6">
            {activeSidebarCategory && (
              <button
                onClick={() => setActiveSidebarCategory(null)}
                className="text-sm underline"
              >
                ← Back
              </button>
            )}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="font-bold"
            >
              ✕
            </button>
          </div>

          {/* ================= PARENT MENU ================= */}
          {!activeSidebarCategory && (
            <div className="flex flex-col gap-4 text-sm uppercase">
              <button onClick={() => setActiveSidebarCategory("new")}>
                New Arrivals
              </button>
              <button onClick={() => setActiveSidebarCategory("best")}>
                Bestsellers
              </button>
              <button onClick={() => setActiveSidebarCategory("under")}>
                $100 and Under
              </button>
              <button onClick={() => setActiveSidebarCategory("seasonal")}>
                Seasonal Styles
              </button>
            </div>
          )}

          {/* ================= CHILD PAGE ================= */}
          {activeSidebarCategory && (
            <div className="animate-slideIn flex flex-col gap-4 text-sm">
              {activeSidebarCategory === "new" && (
                <>
                  <Link href="#">Men New Arrivals</Link>
                  <Link href="#">Women New Arrivals</Link>
                  <Link href="#">Shoes</Link>
                  <Link href="#">Apparel</Link>
                </>
              )}

              {activeSidebarCategory === "best" && (
                <>
                  <Link href="#">Top Rated</Link>
                  <Link href="#">Trending</Link>
                </>
              )}

              {activeSidebarCategory === "under" && (
                <>
                  <Link href="#">Under $100 Shoes</Link>
                  <Link href="#">Under $100 Apparel</Link>
                </>
              )}

              {activeSidebarCategory === "seasonal" && (
                <>
                  <Link href="#">Winter Picks</Link>
                  <Link href="#">Summer Styles</Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
