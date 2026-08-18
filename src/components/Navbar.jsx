import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'Gallery', href: '#' },
    { label: 'Services', href: '#' },
    { label: 'About Us', href: '#' },
    { label: 'Contact', href: '#' }
  ];

  return (
    <>
      <nav className="navbar">
        <a href="#" className="navbar-brand">
          Frameora
        </a>

        {/* Desktop Menu */}
        <ul className="navbar-links">
          {navItems.map((item, idx) => (
            <li key={idx}>
              <a href={item.href} className="navbar-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Button */}
        <button 
          className={`hamburger ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-menu-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-menu-links">
          {navItems.map((item, idx) => (
            <li key={idx}>
              <a 
                href={item.href} 
                className="mobile-menu-link"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
