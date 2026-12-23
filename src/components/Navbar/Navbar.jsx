import { useEffect, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.svg'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import caret_icon from '../../assets/caret_icon.svg'
import profile_img from '../../assets/avatar.svg'
import { logout } from '../../firebase'

const LINKS = ["Home", "TV Shows", "Movies", "New & Popular", "My List", "Browse by Languages"]

const Navbar = ({ view, onView, search, onSearch }) => {

  const navRef = useRef();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // phone menu

  useEffect(() => {
    const handleScroll = () => {
      navRef.current.classList.toggle('nav-dark', window.scrollY >= 80)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={navRef} className='navbar'>
      <div className="navbar-left">
        <button
          type="button"
          className={menuOpen ? 'menu-btn open' : 'menu-btn'}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={()=>{ setMenuOpen(!menuOpen); if (searchOpen) { setSearchOpen(false); onSearch("") } }}
        >
          <span></span><span></span><span></span>
        </button>
        <img src={logo} alt="logo" onClick={()=>{ setMenuOpen(false); onView("Home") }} />
        <ul className={menuOpen ? 'open' : ''}>
          {LINKS.map((name) => (
            <li key={name} className={view === name ? 'active' : ''} onClick={()=>{ setMenuOpen(false); onView(name) }}>{name}</li>
          ))}
        </ul>
      </div>
      <div className="navbar-right">
        {searchOpen && (
          <input
            className='search-input'
            type="search"
            placeholder='Movies and TV shows'
            value={search}
            onChange={(e)=>onSearch(e.target.value)}
            autoFocus
          />
        )}
        <img
          src={search_icon}
          alt="search"
          className='icons'
          onClick={()=>{ setMenuOpen(false); setSearchOpen(!searchOpen); onSearch("") }}
        />
        <p
          className={view === "Children" ? 'children-link active' : 'children-link'}
          onClick={()=>{ setMenuOpen(false); setSearchOpen(false); onView("Children") }}
        >
          Children
        </p>
        <img src={bell_icon} alt="bell_icon"  className='icons'/>
        <div className="navbar-profile">
        <img src={profile_img} alt="profile_img" className='profile'/>
        <img src={caret_icon} alt="caret_icon" />
        <div className="dropdown">
          <p onClick={()=>{logout()}}>Sign Out</p>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
