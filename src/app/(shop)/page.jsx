import Arrival from "@/components/ui/frontend/Home/Arrival"
import Category from "@/components/ui/frontend/Home/Category"
import Collection from "@/components/ui/frontend/Home/Collection"
import Home from "@/components/ui/frontend/Home/Home"
import Section3 from "@/components/ui/frontend/Home/Section3"
import Testimonia from "@/components/ui/frontend/Home/Testimonia"



const page = () => {
  return (
    <div className='w-full h-auto bg-[#ECE9E2]'>
      <Home/>
      <Category/>
      <Section3/>
      <Arrival/>
      <Collection/>
      <Testimonia/>
    </div>
  )
}

export default page
