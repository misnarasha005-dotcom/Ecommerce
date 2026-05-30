import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from "./components/Footer"
import Header from "./components/Header"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/product';
import Viewmore from './pages/Viewmore';
import Pagenotfound from './pages/Pagenotfound';
import { useState } from 'react';
import Cart from './pages/cart';

function App() {

      const products=[
        {
          id:1,
          name:'boAt Rockerz 425 Wireless Bluetooth Headphone',
          description:'Get the best boAt wireless headphones with mic. Choose from true wireless and affordable options for clear calls, great sound, and comfortable all-day wear.',
          price:3000,
          image:'https://www.boat-lifestyle.com/cdn/shop/files/Artboard5_8a0bd5c7-74ef-419f-a304-eae4d1cd6b8c_1500x.png?v=1728871112'
        },
        {
          id:2,
          name:'Dell 15 Laptop',
          description:'Dell laptops are durable, high-performance computing devices ranging from budget-friendly daily drivers to premium workstations. They feature modern processors (Intel Core/Ultra or AMD Ryzen),',
          price:80000,
          image:'https://cdn.mos.cms.futurecdn.net/pyL3b8cis5dcmUvgbe9ygV.jpg'
        },
        {
          id:3,
          name:'JBL Go 4 Ultra-Portable Wireless Bluetooth Speaker',
          description:'Wireless connectivity allows multiple Auracast-enabled PartyBoxes to be linked together for wider sound coverage..',
          price:2000,
          image:'https://static0.pocketlintimages.com/wordpress/wp-content/uploads/wm/149742-speakers-review-jbl-flip-5-review-image1-af8vbdbyer.jpg?w=1600&h=900&fit=crop'
        },
      ]
      const [cart,setCart]=useState([])

  return (

    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home product={products} />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/product' element={<Products product={products} />} />
          <Route path='/viewmore/:id' element={<Viewmore product={products} cart={cart} setCart={setCart}/>} />
           <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>} />
          <Route path='*' element={<Pagenotfound />} />
        </Routes>
        <Footer />
      </BrowserRouter>

    </>

  )


}


export default App