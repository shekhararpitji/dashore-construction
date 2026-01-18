import { useState, useEffect } from 'react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img
              src="/logo.jpeg"
              alt="DASHORE CONSTRUCTION Logo"
              className="h-12 w-12 object-contain"
            />
            <div className={`text-xl md:text-2xl font-bold transition-colors ${
              isScrolled ? 'text-primary-red' : 'text-white'
            }`}>
              DASHORE <span className={isScrolled ? 'text-primary-gold' : 'text-primary-lightGold'}>CONSTRUCTION</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`transition-colors font-medium ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden focus:outline-none transition-colors ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden mt-4 pb-4 space-y-3 ${
            isScrolled ? 'bg-white' : 'bg-gray-900/95 rounded-lg p-4'
          }`}>
            <button
              onClick={() => scrollToSection('home')}
              className={`block w-full text-left transition-colors font-medium py-2 ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`block w-full text-left transition-colors font-medium py-2 ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className={`block w-full text-left transition-colors font-medium py-2 ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className={`block w-full text-left transition-colors font-medium py-2 ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`block w-full text-left transition-colors font-medium py-2 ${
                isScrolled ? 'text-gray-800 hover:text-primary-red' : 'text-white hover:text-primary-lightGold'
              }`}
            >
              Contact
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header