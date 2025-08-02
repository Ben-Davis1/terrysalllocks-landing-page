import React, { useState } from 'react'
import { Menu, X, Phone, Clock, Shield } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Emergency Contact Bar */}
      <div className="bg-emergency-red-600 text-white py-2 px-4">
        <div className="container-max flex flex-col sm:flex-row items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span className="font-semibold">24/7 Emergency Service Available</span>
          </div>
          <div className="flex items-center gap-4 mt-1 sm:mt-0">
            <a href="tel:02086910596" className="flex items-center gap-1 hover:text-red-100 transition-colors">
              <Phone className="w-4 h-4" />
              020 8691 0596
            </a>
            <a href="tel:07956289034" className="flex items-center gap-1 hover:text-red-100 transition-colors">
              <Phone className="w-4 h-4" />
              07956 289034
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-locksmith-red-600 shadow-medium sticky top-0 z-50">
        <div className="container-max">
          <div className="flex items-center justify-between py-2 px-4 sm:px-6">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-white p-2 rounded-lg shadow-soft">
                <img src="/assets/logo.jpg" alt="Terry's All Locks" className="h-8 sm:h-10 object-contain" />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => scrollToSection('services')} 
                className="text-white hover:text-red-200 font-medium transition-colors px-3 py-2"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('about')} 
                className="text-white hover:text-red-200 font-medium transition-colors px-3 py-2"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-white hover:text-red-200 font-medium transition-colors px-3 py-2"
              >
                Contact
              </button>
              <a href="tel:02086910596" className="bg-white text-locksmith-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-red-50 transition-colors shadow-soft ml-4">
                Call Now
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 text-white hover:text-red-200 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-red-500 bg-locksmith-red-600">
              <nav className="px-4 py-6 space-y-1">
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="block w-full text-left text-white hover:text-red-200 hover:bg-red-700 font-medium transition-colors px-4 py-3 rounded-lg"
                >
                  Services
                </button>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="block w-full text-left text-white hover:text-red-200 hover:bg-red-700 font-medium transition-colors px-4 py-3 rounded-lg"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="block w-full text-left text-white hover:text-red-200 hover:bg-red-700 font-medium transition-colors px-4 py-3 rounded-lg"
                >
                  Contact
                </button>
                <div className="pt-4">
                  <a href="tel:02086910596" className="block w-full text-center bg-white text-locksmith-red-600 px-6 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors shadow-soft">
                    Call Now
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  )
}

export default Header