import category1 from "../../../../../public/image/categor-1.webp"
import category2 from "../../../../../public/image/category-2.webp"
import category3 from "../../../../../public/image/category-3.webp"
import category4 from "../../../../../public/image/category-4.webp"
import Link from 'next/link'
import Image from "next/image";

const Category = () => {
  return (
    <div className='w-full mt-4 p-2 '>
        <div className='w-full grid lg:grid-cols-4 sm:grid-cols-2 gap-4'>
          {/* card */}
            <div className="w-full h-full rounded-md relative group ">
            
                <Image src={category1} alt="home" className=" w-full h-full rounded-md transition-all duration-300 ease-in-out group-hover:rounded-full "/>

                {/* overlay buttons */}
                <div className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-2 " >
                    {/* always visible */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium transition-all duration-300 ease-in-out group-hover:bg-white group-hover:text-black">
                    New Arrivals
                    </Link>

                    {/* fade + slide in */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium opacity-0 translate-y-2 transition-all duration-300 delay-100 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 " >
                    Shop Women
                    </Link>

                    <Link href="/blog" className="py-1 px-4 border border-white rounded-full text-white font-medium opacity-0 translate-y-2 transition-all duration-300 delay-200 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 ">
                    Shop Kids
                    </Link>
                </div>
            </div>
            <div className="w-full h-full rounded-md relative group ">
            
                <Image src={category2} alt="home" className=" w-full h-full rounded-md transition-all duration-300 ease-in-out group-hover:rounded-full "/>

                {/* overlay buttons */}
                <div className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-2 " >
                    {/* always visible */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium transition-all duration-300 ease-in-out group-hover:bg-white group-hover:text-black">
                    Shop Men
                    </Link>

                    {/* fade + slide in */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium opacity-0 translate-y-2 transition-all duration-300 delay-100 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 " >
                    Shop Women
                    </Link>

                    
                </div>
            </div>
            <div className="w-full h-full rounded-md relative group ">
            
                <Image src={category3} alt="home" className=" w-full h-full rounded-md transition-all duration-300 ease-in-out group-hover:rounded-full "/>

                {/* overlay buttons */}
                <div className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-2 " >
                    {/* always visible */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium transition-all duration-300 ease-in-out group-hover:bg-white group-hover:text-black">
                    Shop Men
                    </Link>

                    {/* fade + slide in */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium opacity-0 translate-y-2 transition-all duration-300 delay-100 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 " >
                    Shop Women
                    </Link>

                    <Link href="/blog" className="py-1 px-4 border border-white rounded-full text-white font-medium opacity-0 translate-y-2 transition-all duration-300 delay-200 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 ">
                    Shop Kids
                    </Link>
                </div>
            </div>
            <div className="w-full h-full rounded-md relative group ">
            
                <Image src={category4} alt="home" className=" w-full h-full rounded-md transition-all duration-300 ease-in-out group-hover:rounded-full "/>

                {/* overlay buttons */}
                <div className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-2 " >
                    {/* always visible */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium transition-all duration-300 ease-in-out group-hover:bg-white group-hover:text-black">
                    Shop Men
                    </Link>

                    {/* fade + slide in */}
                    <Link href="/blog" className=" py-1 px-4 border border-white rounded-full text-white font-medium opacity-0 translate-y-2 transition-all duration-300 delay-100 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 " >
                    Shop Women
                    </Link>

                    <Link href="/blog" className="py-1 px-4 border border-white rounded-full text-white font-medium opacity-0 translate-y-2 transition-all duration-300 delay-200 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 ">
                    Shop Kids
                    </Link>
                </div>
            </div>


        </div>
      
    </div>
  )
}

export default Category
