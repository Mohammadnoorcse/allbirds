import Link from 'next/link'
import React from 'react'

const Section3 = () => {
  return (
    <div className='mt-[3rem] w-full p-2 '>
        <div className='w-full flex flex-col gap-2 justify-center items-center '>
            <h2 className='text-[30px] font-serif italic'>Tree Runner NZ</h2>
            <p className='text-sm'>Spice (Warm White Sole)-$100</p>
            <div className='flex gap-4 items-center mt-4'>
                <Link href="/" className='py-1 px-4 border border-black uppercase text-sm rounded-full hover:bg-black hover:text-white'>Shop men</Link>
                <Link href="/" className='py-1 px-4 border border-black uppercase text-sm rounded-full hover:bg-black hover:text-white'>Shop women</Link>

            </div>
        </div>

        <div className='w-full bg-[#B65129] py-8 mt-8 rounded-md flex justify-center items-center flex-col gap-4'>
            <h3 className='text-[30px] font-serif italic text-white'>The Varsity Collection</h3>
            <p className='text-sm italic text-white'>Old School Vibes. New School Comfort.</p>
              <Link href="/" className='py-1 px-4 border border-white text-white uppercase text-sm rounded-full hover:bg-white hover:text-black'>Shop Now</Link>

        </div>
      
    </div>
  )
}

export default Section3
