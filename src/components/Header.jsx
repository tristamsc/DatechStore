import React, { useEffect, useState } from 'react'
import { Nav } from './Nav'
import { Link } from 'react-router-dom'
import logo from '../assets/logo-datech.png'
import { SeachBar } from './SearchBar'
import { NavIcons } from './NavIcons'

export const Header = () => {
  const[isScrolled, setIsScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    }
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    }
  },[])

  return (
    <header className={`header ${isScrolled ? 'scroll' : ''}`}>
      <div>
        <Link to='/home'><img className='logo-img' src={logo} alt="" /></Link>
        <Nav />
        <SeachBar/>
        <NavIcons/>
      </div>
    </header>
    
  )
}
