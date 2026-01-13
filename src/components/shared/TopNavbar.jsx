import React from 'react'
import Link from 'next/link'

const TopNavbar = () => {
  return (
    <div className='w-full bg-black py-2 flex justify-center items-center'>
        <p className='text-white flex gap-1 text-[12px] font-medium'> Shop New Arrivals.
            <Link href="/blog" className='underline'>Shop Men</Link>
            |
            <Link href="/blog" className='underline'>Shop Women</Link> 
        </p>
        
    </div>
  )
}

export default TopNavbar
