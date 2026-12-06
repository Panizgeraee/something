import Navbar from './NavBar';
import { Outlet } from 'react-router';
import Footer from './Footer'
function AppLayout() {
  return (
    <>
      <Navbar/>
      <Outlet />
      <Footer/>
    </>
  )
}

export default AppLayout
