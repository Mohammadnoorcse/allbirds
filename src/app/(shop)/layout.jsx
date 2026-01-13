import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import TopNavbar from '@/components/shared/TopNavbar'


const layout = ({children}) => {
  return (
    <div>
      <TopNavbar/>
      <Navbar/>
      {children}
      <Footer/>
    </div>
  )
}

export default layout

