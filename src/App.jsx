import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Navbar from './component/Navbar'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import PlaceOder from './pages/PlaceOder'
import Oders from './pages/Oders'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Footer from './component/Footer'
import SearchBar from './component/SearchBar'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'


const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <SearchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/PlaceOder' element={<PlaceOder />} />
        <Route path='/order' element={<Oders />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
