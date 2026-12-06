import AppLayout from "./Components/AppLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";       
import Blog from "./pages/Blog";       
import Contact from "./pages/Contact"; 
import Auth from "./pages/Auth";       
import Cart from "./pages/Cart";       
import { Route, Routes } from "react-router"; 
import BlogPage from "./pages/BlogPage";

export default function App() {
  return ( 
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPage/>}/>
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
  );
}