
import Image from "next/image";
import Link from 'next/link'
import home from "../../../../../public/image/home-section.webp"

const Home = () => {
  return (
    <div className="p-2">
      <div className="w-full h-[30rem] relative">
         <Image src={home} alt="home" className="w-full h-full rounded-md"/>

         <div className="absolute bottom-10 right-10 flex gap-4">
          <Link href="/blog" className='uppercase py-2 px-4 bg-white rounded-full font-medium hover:text-white hover:bg-black'>Shop Men</Link>
          <Link href="/blog" className='uppercase py-2 px-4 bg-white rounded-full font-medium hover:text-white hover:bg-black'>Shop woMen</Link>

         </div>
      </div>
      
    </div>
  )
}

export default Home
