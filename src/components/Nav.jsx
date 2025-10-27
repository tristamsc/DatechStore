import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export const Nav = () => {
    const location = useLocation();
    const menuActive = (path) => {return (location.pathname === path)};

  return (
    <>
      <ul className='nav'>
        <li><Link className={menuActive('/home')? 'open' : ''}  to={'/home'}>Inicio</Link></li>
        <li><Link className={menuActive ('/products')? 'open' : ''} to={'/products'}>Productos</Link></li>
        <li><Link className={menuActive('/contact')? 'open' : ''}  to={'/contact'}>Contacto</Link></li>
      </ul>
    </>
  )
}
