import React from 'react'
import { 
  Shield, 
  Key, 
  Car, 
  Home, 
  Building, 
  Clock, 
  AlertTriangle, 
  Settings,
  Lock,
  Camera,
  DoorOpen,
  Archive
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: AlertTriangle,
      title: "24/7 Emergency Lockout",
      description: "Locked out? We'll get you back in quickly and safely, day or night.",
      features: ["Rapid response", "No damage guarantee", "All lock types"],
      color: "emergency-red"
    },
    {
      icon: Lock,
      title: "Lock Installation & Repair",
      description: "Professional installation and repair of all types of locks for maximum security.",
      features: ["High-security locks", "Smart locks", "Lock upgrades"],
      color: "locksmith-red"
    },
    {
      icon: Key,
      title: "Key Cutting Services",
      description: "Precision key cutting for all types of keys, from standard to high-security.",
      features: ["While you wait", "All key types", "Duplicate keys"],
      color: "accent-gold"
    },
    {
      icon: Car,
      title: "Vehicle Security",
      description: "Car lockout assistance and automotive security solutions.",
      features: ["Car lockouts", "Key replacement", "Ignition repair"],
      color: "locksmith-black"
    },
    {
      icon: Home,
      title: "Residential Security",
      description: "Complete home security solutions to keep your family safe.",
      features: ["Door locks", "Window locks", "Security upgrades"],
      color: "locksmith-red"
    },
    {
      icon: Building,
      title: "Commercial Security",
      description: "Business security systems and access control solutions.",
      features: ["Master key systems", "Access control", "Security audits"],
      color: "locksmith-black"
    },
    {
      icon: Camera,
      title: "Burglar Alarm Installation",
      description: "Professional burglar alarm systems to protect your property.",
      features: ["Wireless systems", "Monitoring", "Smart integration"],
      color: "emergency-red"
    },
    {
      icon: DoorOpen,
      title: "Door Entry Systems",
      description: "Modern door entry and intercom systems for homes and businesses.",
      features: ["Video intercoms", "Access keypads", "Remote control"],
      color: "accent-gold"
    },
    {
      icon: Archive,
      title: "Safe Installation",
      description: "Professional safe installation and opening services.",
      features: ["Home safes", "Business safes", "Safe opening"],
      color: "trust-gray"
    }
  ]

  const getColorClasses = (color) => {
    const colorMap = {
      'emergency-red': 'border-emergency-red-200 bg-emergency-red-50 text-emergency-red-600',
      'locksmith-red': 'border-locksmith-red-200 bg-locksmith-red-50 text-locksmith-red-600',
      'locksmith-black': 'border-locksmith-black-200 bg-locksmith-black-50 text-locksmith-black-600',
      'accent-gold': 'border-accent-gold-200 bg-accent-gold-50 text-accent-gold-600',
      'trust-gray': 'border-trust-gray-200 bg-trust-gray-50 text-trust-gray-600'
    }
    return colorMap[color] || colorMap['locksmith-red']
  }

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-trust-gray-900 mb-6">
            Our <span className="text-gradient">Locksmith Services</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-trust-gray-600 max-w-3xl mx-auto leading-relaxed">
            From emergency lockouts to complete security system installations, 
            we provide comprehensive locksmith services across London and surrounding areas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div 
                key={index} 
                className="bg-white border border-trust-gray-200 rounded-xl p-4 sm:p-6 shadow-soft hover:shadow-medium transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-3 sm:mb-4 ${getColorClasses(service.color)}`}>
                  <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-semibold text-trust-gray-900 mb-2 sm:mb-3">
                  {service.title}
                </h3>
                
                <p className="text-sm sm:text-base text-trust-gray-600 mb-3 sm:mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-trust-gray-700">
                      <div className="w-1.5 h-1.5 bg-locksmith-red-600 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Emergency CTA */}
        <div className="bg-gradient-to-r from-emergency-red-600 to-emergency-red-700 rounded-2xl p-4 sm:p-6 md:p-8 text-center text-white shadow-medium">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <Clock className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 animate-pulse-slow" />
          </div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Need Emergency Help?</h3>
          <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 text-red-100">
            Locked out or facing a security emergency? We're available 24/7 to help you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a href="tel:02086910596" className="bg-white text-emergency-red-600 px-4 sm:px-6 md:px-8 py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base md:text-lg hover:bg-red-50 transition-colors inline-flex items-center justify-center gap-2">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
              Call Emergency Line
            </a>
            <a href="tel:07956289034" className="border-2 border-white text-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 rounded-lg font-bold text-sm sm:text-base md:text-lg hover:bg-white hover:text-emergency-red-600 transition-colors inline-flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              Mobile Response
            </a>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-16 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-trust-gray-900 mb-4">Service Areas</h3>
          <p className="text-base sm:text-lg text-trust-gray-600 max-w-2xl mx-auto">
            We proudly serve most of London and surrounding areas. 
            Based in Brockley (SE4), we provide fast response times across South East London and beyond.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Services