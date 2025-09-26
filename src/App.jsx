import { Route, Routes } from "react-router-dom"
import Navigationbar from "./components/Navigationbar"
import HomePage from "./pages/home/HomePage"
import AboutPage from "./pages/about/AboutPage"
import Services from "./pages/service/Services"
import Products from "./pages/products/Products"
import BlogPage from "./pages/blog/BlogPage"
import ContactUs from "./pages/contact/ContactUs"
import HomeDetails from "./pages/products/HomeDetails"
import NotFound from "./pages/home/NotFound"
import CartList from "./pages/products/CartList"


const App = () => {
  
  return (
    <>
      <Navigationbar />

      {/* define our routes here */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/carts" element={<CartList />} />
        <Route path="/homedetails/:id" element={<HomeDetails />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactUs />} />

        <Route path="*" element={<NotFound />}  />
      </Routes>
    </>
  )
}

export default App