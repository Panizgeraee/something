import { Outlet } from "react-router"
import Navbar from './NavBar';
function AppLayout() {
  return (
    <Navbar/>
    <Outlet/>
  )
}

export default AppLayout
