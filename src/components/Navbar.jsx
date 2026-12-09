import { useState, useEffect } from 'react'
import { Menu, X, Code2, ArrowUpRight } from 'lucide-react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ]

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <nav className="navbar">

      {/* Logo */}
      <a
        href="#home"
        className="nav-logo"
        onClick={() => setMenuOpen(false)}
      >
        <Code2 size={25} />

        <span data-agent-target>
          NAREN<span className="gradient-text">.</span>
        </span>
      </a>

      {/* Navigation links */}
      <div
        id="mobile-navigation"
        className={`nav-links ${menuOpen ? 'active' : ''}`}
      >
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            data-agent-target
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Contact button */}
      <a
        href="#contact"
        className="nav-contact"
        data-agent-target
        onClick={() => setMenuOpen(false)}
      >
        Let's Talk <ArrowUpRight size={17} />
      </a>

      {/* Mobile menu button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

    </nav>
  )
}

export default Navbar