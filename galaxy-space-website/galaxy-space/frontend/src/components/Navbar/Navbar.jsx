import React, { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

// 🚀 Navbar - Navigation component shown on all pages
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Add shadow when user scrolls down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      {/* Logo */}
      <div className={styles.logo}>
        <span className={styles.rocketIcon}>🚀</span>
        <span className={styles.logoText}>Galaxy Explorer</span>
      </div>

      {/* Hamburger for mobile */}
      <button
        className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {/* Navigation Links */}
      <ul className={`${styles.navLinks} ${menuOpen ? styles.mobileOpen : ''}`}>
        <NavItem to="/" icon="🏠" label="Home" />
        <NavItem to="/about" icon="🪐" label="Planets" />
        <NavItem to="/contact" icon="📡" label="Contact" />
        <NavItem to="/chatbot" icon="👽" label="Chat Bot" />
      </ul>
    </nav>
  )
}

// Nested NavItem component (reusable nav link)
function NavItem({ to, icon, label }) {
  return (
    <li className={styles.navItem}>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${styles.navLink} ${isActive ? styles.active : ''}`
        }
      >
        <span className={styles.navIcon}>{icon}</span>
        <span>{label}</span>
      </NavLink>
    </li>
  )
}

export default Navbar
