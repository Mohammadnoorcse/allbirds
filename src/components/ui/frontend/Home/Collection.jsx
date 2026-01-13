import React from 'react'
import Link from "next/link";
import Image from "next/image";
import collection1 from "../../../../../public/image/collection-1.webp";
import collection2 from "../../../../../public/image/collection-2.webp";

const Collection = () => {
  return (
  <div className="mt-4 p-2 w-full">
  <div className="w-full grid grid-cols-2 gap-4">
    {/* card */}
    <div className="w-full h-full relative">
      <Image
        src={collection1}
        alt="collection-1"
        className="w-full h-full rounded object-cover"
      />

      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
        <p className="font-serif text-3xl md:text-[40px] font-medium text-white">
          Varsity Collection
        </p>
        <p className="text-sm md:text-base font-sans text-white">
          Old School Vibes. New School Comfort.
        </p>
         <Link href="/" className='py-1 px-4 border border-white text-black bg-white uppercase text-sm rounded-full hover:bg-black hover:text-white'>Shop Now</Link>

      </div>
    </div>
    {/* card */}
    <div className="w-full h-full relative">
      <Image
        src={collection2}
        alt="collection-1"
        className="w-full h-full rounded object-cover"
      />

      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
        <p className="font-serif text-3xl md:text-[40px] font-medium text-white">
          New Arrivals
        </p>
        <p className="text-sm md:text-base font-sans text-white">
          The Latest And Greatest
        </p>
        
         <Link href="/" className='py-1 px-4 border border-white text-black bg-white uppercase text-sm rounded-full hover:bg-black hover:text-white'>Shop Now</Link>

      </div>
    </div>
  </div>
</div>

  )
}

export default Collection
