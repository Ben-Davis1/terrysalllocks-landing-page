import React from 'react'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Shield, 
  AlertCircle,
  CheckCircle,
  MessageCircle
} from 'lucide-react'

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Main Phone",
      value: "020 8691 0596",
      href: "tel:02086910596",
      description: "Our main line for all locksmith services",
      available: "Available 24/7"
    },
    {
      icon: Phone,
      title: "Mobile",
      value: "07956 289034",
      href: "tel:07956289034",
      description: "Direct mobile line for urgent response",
      available: "Emergency line"
    },
    {
      icon: Mail,
      title: "Email",
      value: "terrysalllocks@aol.com",
      href: "mailto:terrysalllocks@aol.com",
      description: "Send us your security requirements",
      available: "Response within 24hrs"
    },
    {
      icon: MapPin,
      title: "Address",
      value: "379 Brockley Road, London SE4 2PH",
      href: "#",
      description: "Visit us or we'll come to you",
      available: "Based in Brockley"
    }
  ]

  const serviceAreas = [
    "Brockley", "Lewisham", "New Cross", "Deptford", "Greenwich", "Blackheath",
    "Forest Hill", "Sydenham", "Catford", "Hither Green", "Lee", "Eltham",
    "Bermondsey", "Rotherhithe", "Surrey Quays", "Canary Wharf", "Isle of Dogs",
    "Peckham", "Camberwell", "Dulwich", "East Dulwich", "Honor Oak", "Crofton Park"
  ]

  const emergencySteps = [
    {
      step: "1",
      title: "Call Us Immediately",
      description: "Phone 020 8691 0596 or 07956 289034 for instant response"
    },
    {
      step: "2",
      title: "Explain Your Situation",
      description: "Tell us your location and type of emergency (lockout, break-in, etc.)"
    },
    {
      step: "3",
      title: "We'll Come to You",
      description: "Our experienced locksmith will arrive quickly with the right tools"
    },
    {
      step: "4",
      title: "Problem Solved",
      description: "We'll get you back in safely and securely, with minimal fuss"
    }
  ]

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-trust-gray-900 mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-trust-gray-600 max-w-3xl mx-auto leading-relaxed">
            Need our locksmith services? We're here to help 24/7. 
            Contact us for emergency lockouts, security installations, or any locksmith needs.
          </p>
        </div>

        {/* Emergency Banner */}
        <div className="bg-gradient-to-r from-emergency-red-600 to-emergency-red-700 rounded-2xl p-4 sm:p-6 mb-16 text-white text-center">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 animate-pulse-slow" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold mb-2">Emergency Locksmith Service</h3>
          <p className="text-red-100 mb-4 text-sm sm:text-base">Locked out? Security emergency? We're available 24/7</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:02086910596" className="bg-white text-emergency-red-600 px-6 py-3 rounded-lg font-bold hover:bg-red-50 transition-colors inline-flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              020 8691 0596
            </a>
            <a href="tel:07956289034" className="border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-emergency-red-600 transition-colors inline-flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              07956 289034
            </a>
          </div>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {contactMethods.map((contact, index) => {
            const IconComponent = contact.icon
            return (
              <div key={index} className="bg-trust-gray-50 p-4 sm:p-6 rounded-xl border border-trust-gray-200 hover:shadow-medium transition-all hover:transform hover:scale-105">
                <div className="bg-locksmith-red-100 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-locksmith-red-600" />
                </div>
                <h3 className="font-semibold text-trust-gray-900 mb-2 text-sm sm:text-base">{contact.title}</h3>
                <a 
                  href={contact.href} 
                  className="text-locksmith-red-600 font-medium hover:text-locksmith-red-700 transition-colors block mb-2"
                >
                  {contact.value}
                </a>
                <p className="text-xs sm:text-sm text-trust-gray-600 mb-2">{contact.description}</p>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-accent-gold-600" />
                  <span className="text-xs sm:text-sm text-accent-gold-700 font-medium">{contact.available}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Emergency Process */}
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-trust-gray-900 mb-4 sm:mb-6">Emergency Locksmith Process</h3>
              <div className="space-y-4">
                {emergencySteps.map((step, index) => (
                  <div key={index} className="flex gap-3 sm:gap-4">
                    <div className="bg-locksmith-red-600 text-white w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-trust-gray-900 mb-1 text-sm sm:text-base">{step.title}</h4>
                      <p className="text-trust-gray-600 text-xs sm:text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-locksmith-red-50 p-4 sm:p-6 rounded-xl border border-locksmith-red-200">
              <h4 className="font-semibold text-locksmith-red-900 mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                Why Choose Terry's All Locks?
              </h4>
              <div className="space-y-3">
                {[
                  "32+ years of trusted service in London",
                  "Family-owned business with personal service",
                  "24/7 emergency response available",
                  "Fully insured and professional",
                  "No call-out charge for emergencies",
                  "All work guaranteed"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-locksmith-red-600 flex-shrink-0" />
                    <span className="text-locksmith-red-800 text-xs sm:text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Service Areas */}
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-trust-gray-900 mb-4 sm:mb-6">Service Areas</h3>
              <p className="text-trust-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                Based in Brockley (SE4), we provide locksmith services across London and surrounding areas. 
                Our coverage includes but is not limited to:
              </p>
              <div className="grid grid-cols-2 gap-1 sm:gap-2 mb-4 sm:mb-6">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                    <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-locksmith-red-600 rounded-full"></div>
                    <span className="text-trust-gray-700">{area}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-trust-gray-600">
                Don't see your area listed? Give us a call - we may still be able to help!
              </p>
            </div>

            {/* Business Hours */}
            <div className="bg-white p-4 sm:p-6 rounded-xl border border-trust-gray-200 shadow-soft">
              <h4 className="font-semibold text-trust-gray-900 mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-locksmith-red-600" />
                Business Hours
              </h4>
              <div className="space-y-2 text-trust-gray-600 text-sm sm:text-base">
                <div className="flex justify-between">
                  <span>Emergency Service:</span>
                  <span className="font-medium text-emergency-red-600">24/7 Available</span>
                </div>
                <div className="flex justify-between">
                  <span>Regular Service:</span>
                  <span className="font-medium">Mon-Sun 8am-8pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Phone Enquiries:</span>
                  <span className="font-medium">24 Hours</span>
                </div>
              </div>
            </div>

            {/* Contact Form CTA */}
            <div className="bg-gradient-to-r from-locksmith-red-600 to-locksmith-black-800 p-4 sm:p-6 rounded-xl text-white text-center">
              <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3" />
              <h4 className="font-bold text-base sm:text-lg mb-2">Need a Quote?</h4>
              <p className="text-red-100 mb-3 sm:mb-4 text-xs sm:text-sm">
                Call us to discuss your locksmith needs and get a free, no-obligation quote.
              </p>
              <a href="tel:02086910596" className="bg-white text-locksmith-red-600 px-4 sm:px-6 py-2 rounded-lg font-semibold hover:bg-red-50 transition-colors inline-block text-sm sm:text-base">
                Call for Free Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact