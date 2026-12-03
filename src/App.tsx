import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Service from './pages/Service';
import NotFound from './pages/NotFound';
import './styles/theme.css'
import Details from './pages/Details';
export default function App() {
  return (
    <>
      <Header />
      <main className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products kind="all" />} />
          <Route path="/makeup" element={<Products kind="Makeup" />} />
          <Route path="/skincare" element={<Products kind="SkinCare" />} />
          <Route path="/haircare" element={<Products kind="HairCare" />} />
          <Route path="/fragrance" element={<Products kind="Fragrance" />} />
          <Route path="/discount" element={<Products kind="discount" />} />
          <Route path="/fav" element={<Products kind="fav" />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/service" element={<Service />} />
          <Route path="/product/:id" element={<Details />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" />} />
        </Routes>
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}