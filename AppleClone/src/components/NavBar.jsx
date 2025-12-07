import React from 'react'
import { navLinks } from '../constance'

const NavBar = () => {
  return (
    <header>
      <nav>
        <img src="/logo.svg" alt="Apple Logo" />

        <ul>
          {navLinks.map(({label}) => (
            <li key={label}>
              <a href={label}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default NavBar
