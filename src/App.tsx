import AppLayout from "./Components/AppLayout"
import Home from "./pages/Home"
import {Route ,  Routes } from "react-router"
export default function App() {
  return( 
      <Routes>
        <Route element={<AppLayout/>}>
          <Route index element={<Home />}/>
          <Route path="/shop" element={<Shop />}/>
          <Route path="/blog" element={<Blog />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path="/auth" element={<Auth />}/>
          <Route path="/cart" element={<Cart />}/>

        </Route>
      </Routes>
  )
}