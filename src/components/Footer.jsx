import React from 'react'
import { 
  Shield, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: "Emergency Service", href: "tel:02086910596" },
    { name: "Services", href: "#services" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" }
  ]

  const services = [
    "Emergency Lockouts",
    "Lock Installation",
    "Key Cutting",
    "Car Locksmith",
    "Burglar Alarms",
    "Door Entry Systems",
    "Safe Installation",
    "Security Upgrades"
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId) => {
    if (sectionId.startsWith('#')) {
      const element = document.getElementById(sectionId.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-trust-gray-900 text-white">
      {/* Emergency Strip */}
      <div className="bg-emergency-red-600 py-4">
        <div className="container-max text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5 animate-pulse-slow" />
            <span className="font-bold text-lg">Emergency Locksmith Available 24/7</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:02086910596" className="bg-white text-emergency-red-600 px-6 py-2 rounded-lg font-bold hover:bg-red-50 transition-colors inline-flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              020 8691 0596
            </a>
            <a href="tel:07956289034" className="border-2 border-white text-white px-6 py-2 rounded-lg font-bold hover:bg-white hover:text-emergency-red-600 transition-colors inline-flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              07956 289034
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-locksmith-red-600 p-2 rounded-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Terry's All Locks</h3>
                  <p className="text-trust-gray-400">Professional Locksmith Services</p>
                </div>
              </div>
              
              <p className="text-trust-gray-300 mb-6 leading-relaxed">
                Family-owned locksmith business serving London for over 32 years. 
                Now in its second generation with Terry Bland (junior) continuing the tradition 
                of excellence. "We want to make sure you're secure."
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-locksmith-red-400 flex-shrink-0" />
                  <span className="text-trust-gray-300">379 Brockley Road, London SE4 2PH</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-locksmith-red-400 flex-shrink-0" />
                  <div className="space-y-1">
                    <a href="tel:02086910596" className="text-trust-gray-300 hover:text-white transition-colors block">
                      020 8691 0596
                    </a>
                    <a href="tel:07956289034" className="text-trust-gray-300 hover:text-white transition-colors block">
                      07956 289034 (Mobile)
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-locksmith-red-400 flex-shrink-0" />
                  <a href="mailto:terrysalllocks@aol.com" className="text-trust-gray-300 hover:text-white transition-colors">
                    terrysalllocks@aol.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-locksmith-red-400 flex-shrink-0" />
                  <span className="text-trust-gray-300">24/7 Emergency Service Available</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault()
                          scrollToSection(link.href)
                        }
                      }}
                      className="text-trust-gray-300 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Our Services</h4>
              <ul className="space-y-2">
                {services.map((service, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-locksmith-red-400 rounded-full"></div>
                    <span className="text-trust-gray-300 text-sm">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="border-t border-trust-gray-700 pt-8 mb-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center">
                <div className="bg-trust-gray-800 p-3 rounded-full mb-2">
                  <Star className="w-6 h-6 text-accent-gold-400" />
                </div>
                <span className="text-accent-gold-400 font-bold text-lg">32+</span>
                <span className="text-trust-gray-400 text-sm">Years Experience</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-trust-gray-800 p-3 rounded-full mb-2">
                  <Shield className="w-6 h-6 text-locksmith-red-400" />
                </div>
                <span className="text-locksmith-red-400 font-bold text-lg">100%</span>
                <span className="text-trust-gray-400 text-sm">Insured</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-trust-gray-800 p-3 rounded-full mb-2">
                  <Clock className="w-6 h-6 text-emergency-red-400" />
                </div>
                <span className="text-emergency-red-400 font-bold text-lg">24/7</span>
                <span className="text-trust-gray-400 text-sm">Emergency</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-trust-gray-800 p-3 rounded-full mb-2">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-green-400 font-bold text-lg">2nd</span>
                <span className="text-trust-gray-400 text-sm">Generation</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-trust-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-trust-gray-400 text-sm">
                © {currentYear} Terry's All Locks. All rights reserved. | Family-owned locksmith business serving London since {currentYear - 32}.
              </div>
              <button
                onClick={scrollToTop}
                className="bg-locksmith-red-600 text-white px-4 py-2 rounded-lg hover:bg-locksmith-red-700 transition-colors text-sm font-medium"
              >
                Back to Top
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer