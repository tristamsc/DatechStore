import { useState } from 'react'
import './App.css'
import { Route, Router, Routes } from 'react-router-dom'
import {Home}  from './pages/home/Home'
import { Cart } from './pages/cart/Cart'
import { Login } from './pages/login/Login'
import { Products } from './pages/products/Products'
import {ContactForm} from './pages/contact/ContactForm'

function App() {
  return (
    <>
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/' element={<Login />} />      
          <Route path='/products' element={<Products />} />      
          <Route path='/contact' element={<ContactForm/>} />      
        </Routes>
    </>
  )
}

export default App
