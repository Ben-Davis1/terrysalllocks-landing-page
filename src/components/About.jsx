import React from 'react'
import { 
  Shield, 
  Users, 
  Award, 
  Heart, 
  Clock, 
  CheckCircle,
  Star,
  MapPin,
  Phone
} from 'lucide-react'

const About = () => {
  const achievements = [
    {
      icon: Clock,
      number: "32+",
      label: "Years in Business",
      description: "Over three decades of trusted service"
    },
    {
      icon: Users,
      number: "2nd",
      label: "Generation",
      description: "Family business passed down through generations"
    },
    {
      icon: Shield,
      number: "100%",
      label: "Insured",
      description: "Fully insured for your peace of mind"
    },
    {
      icon: Star,
      number: "24/7",
      label: "Availability",
      description: "Always here when you need us most"
    }
  ]

  const values = [
    {
      icon: Heart,
      title: "Family Values",
      description: "As a family-owned business, we treat every customer like family, providing personal service with genuine care."
    },
    {
      icon: Shield,
      title: "Security First",
      description: "Your security is our priority. We use only the highest quality locks and security systems to protect what matters most."
    },
    {
      icon: Award,
      title: "Professional Excellence",
      description: "With over 32 years of experience, we bring unmatched expertise to every job, big or small."
    },
    {
      icon: CheckCircle,
      title: "Reliable Service",
      description: "When you call Terry's All Locks, you can count on prompt, professional service every single time."
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-trust-gray-50 to-white">
      <div className="container-max">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-trust-gray-900 mb-6">
            About <span className="text-gradient">Terry's All Locks</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-trust-gray-600 max-w-3xl mx-auto leading-relaxed">
            A trusted family business with over 32 years of experience serving London. 
            Now in its second generation with Terry Bland (junior) carrying on the tradition of excellence.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Column - Story */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-soft border border-trust-gray-200">
              <h3 className="text-2xl font-bold text-trust-gray-900 mb-4">Our Story</h3>
              <div className="space-y-4 text-trust-gray-600 leading-relaxed">
                <p>
                  Founded over 32 years ago, Terry's All Locks has been a cornerstone of security 
                  services in London. What started as a commitment to helping people secure their 
                  homes and businesses has grown into a trusted family legacy.
                </p>
                <p>
                  Today, under the leadership of Terry Bland (junior), we continue the family 
                  tradition of providing exceptional locksmith services with the same dedication 
                  and personal touch that has defined us for over three decades.
                </p>
                <div className="bg-locksmith-red-50 p-4 rounded-lg border-l-4 border-locksmith-red-600">
                  <p className="font-semibold text-locksmith-red-800 text-lg">
                    "We want to make sure you're secure"
                  </p>
                  <p className="text-locksmith-red-700 text-sm mt-1">- Our commitment to every customer</p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white p-6 rounded-xl shadow-soft border border-trust-gray-200">
              <h4 className="font-semibold text-trust-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-locksmith-red-600" />
                Find Us
              </h4>
              <div className="space-y-2 text-trust-gray-600">
                <p><strong>Address:</strong> 379 Brockley Road, London SE4 2PH</p>
                <p><strong>Phone:</strong> 020 8691 0596</p>
                <p><strong>Mobile:</strong> 07956 289034</p>
                <p><strong>Email:</strong> terrysalllocks@aol.com</p>
              </div>
            </div>
          </div>

          {/* Right Column - Values */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-trust-gray-900 mb-6">Why Choose Us?</h3>
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-soft border border-trust-gray-200 hover:shadow-medium transition-shadow">
                  <div className="flex gap-4">
                    <div className="bg-locksmith-red-100 p-3 rounded-lg flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-locksmith-red-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-trust-gray-900 mb-2">{value.title}</h4>
                      <p className="text-trust-gray-600 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-medium border border-trust-gray-200">
          <h3 className="text-xl sm:text-2xl font-bold text-trust-gray-900 text-center mb-6 sm:mb-8">Our Track Record</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <div key={index} className="text-center">
                  <div className="bg-locksmith-red-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-locksmith-red-600" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-locksmith-red-600 mb-1 sm:mb-2">{achievement.number}</div>
                  <div className="font-semibold text-trust-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">{achievement.label}</div>
                  <div className="text-xs sm:text-sm text-trust-gray-600">{achievement.description}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Enhanced Storefront Gallery Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-trust-gray-900 mb-4">Visit Our Professional Storefront</h3>
            <p className="text-base sm:text-lg text-trust-gray-600 max-w-2xl mx-auto">
              Located in the heart of London, our established storefront has been serving the community for over three decades.
            </p>
          </div>
          
          {/* Mobile: Single Column Layout */}
          <div className="lg:hidden space-y-6">
            {/* Primary Storefront Image - Mobile Optimized */}
            <div className="relative group">
              <div className="relative bg-white p-3 rounded-xl shadow-lg">
                <div className="relative overflow-hidden rounded-lg">
                  <img 
                    src="/assets/pic1.jpg" 
                    alt="Terry's All Locks Professional Storefront - 379 Brockley Road, London SE4 2PH" 
                    className="w-full h-64 sm:h-72 object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-locksmith-black-900/50 via-transparent to-transparent"></div>
                  
                  {/* Mobile-optimized overlay */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="bg-white/95 backdrop-blur-sm p-3 rounded-lg">
                      <div className="text-center">
                        <h4 className="font-bold text-trust-gray-900 text-base mb-1">Our Established Location</h4>
                        <p className="text-xs text-trust-gray-600 flex items-center justify-center gap-1">
                          <MapPin className="w-3 h-3 text-locksmith-red-600" />
                          379 Brockley Road, London SE4 2PH
                        </p>
                        <div className="bg-locksmith-red-100 px-2 py-1 rounded-full mt-2 inline-block">
                          <span className="text-xs font-semibold text-locksmith-red-700">Since 1991</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Image - Mobile */}
            <div className="relative group">
              <div className="relative bg-white p-3 rounded-lg shadow-lg">
                <div className="relative overflow-hidden rounded-md">
                  <img 
                    src="/assets/pic2.jpg" 
                    alt="Terry's All Locks Shop Interior and Services" 
                    className="w-full h-48 sm:h-56 object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  
                  {/* Service indicator overlay */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="bg-white/90 backdrop-blur-sm p-2 rounded text-center">
                      <p className="text-xs font-semibold text-trust-gray-800">Professional Services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Trust Indicators - 2 Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Customer Trust */}
              <div className="bg-white p-4 rounded-lg shadow-soft border border-trust-gray-100">
                <div className="flex items-center gap-3">
                  <div className="bg-accent-gold-100 p-2 rounded-lg">
                    <Star className="w-4 h-4 text-accent-gold-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-trust-gray-900 text-sm">Trusted by Locals</h5>
                    <p className="text-xs text-trust-gray-600">Serving London families</p>
                  </div>
                </div>
              </div>

              {/* Emergency Service */}
              <div className="bg-white p-4 rounded-lg shadow-soft border border-trust-gray-100">
                <div className="flex items-center gap-3">
                  <div className="bg-emergency-red-100 p-2 rounded-lg">
                    <Clock className="w-4 h-4 text-emergency-red-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-trust-gray-900 text-sm">Always Available</h5>
                    <p className="text-xs text-trust-gray-600">24/7 emergency service</p>
                  </div>
                </div>
              </div>

              {/* Professional Standard */}
              <div className="bg-white p-4 rounded-lg shadow-soft border border-trust-gray-100 sm:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="bg-locksmith-red-100 p-2 rounded-lg">
                    <Shield className="w-4 h-4 text-locksmith-red-600" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-trust-gray-900 text-sm">Fully Insured</h5>
                    <p className="text-xs text-trust-gray-600">Complete peace of mind for every service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop: 3-Column Layout (Hidden on Mobile) */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-8">
            {/* Primary Storefront Image */}
            <div className="lg:col-span-2">
              <div className="relative group">
                {/* Professional border effect */}
                <div className="absolute -inset-1 bg-gradient-to-br from-locksmith-red-600 to-locksmith-black-800 rounded-2xl blur-sm opacity-20 group-hover:opacity-30 transition-opacity"></div>
                
                <div className="relative bg-white p-4 rounded-xl shadow-xl">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src="/assets/pic1.jpg" 
                      alt="Terry's All Locks Professional Storefront - 379 Brockley Road, London SE4 2PH" 
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    
                    {/* Professional overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-locksmith-black-900/50 via-transparent to-transparent"></div>
                    
                    {/* Location and establishment info overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-trust-gray-900 text-lg mb-1">Our Established Location</h4>
                            <p className="text-sm text-trust-gray-600 flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-locksmith-red-600" />
                              379 Brockley Road, London SE4 2PH
                            </p>
                          </div>
                          <div className="bg-locksmith-red-100 px-3 py-1 rounded-full">
                            <span className="text-xs font-semibold text-locksmith-red-700">Since 1991</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Image and Trust Elements */}
            <div className="space-y-6">
              {/* Secondary Storefront Image */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-locksmith-red-500 to-locksmith-red-700 rounded-xl blur-sm opacity-30"></div>
                <div className="relative bg-white p-3 rounded-lg shadow-lg">
                  <div className="relative overflow-hidden rounded-md">
                    <img 
                      src="/assets/pic2.jpg" 
                      alt="Terry's All Locks Shop Interior and Services" 
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    
                    {/* Service indicator overlay */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="bg-white/90 backdrop-blur-sm p-2 rounded text-center">
                        <p className="text-xs font-semibold text-trust-gray-800">Professional Services</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 gap-4">
                {/* Customer Trust */}
                <div className="bg-white p-4 rounded-lg shadow-soft border border-trust-gray-100 hover:shadow-medium transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="bg-accent-gold-100 p-2 rounded-lg">
                      <Star className="w-5 h-5 text-accent-gold-600" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-trust-gray-900 text-sm">Trusted by Locals</h5>
                      <p className="text-xs text-trust-gray-600">Serving London families & businesses</p>
                    </div>
                  </div>
                </div>

                {/* Emergency Service */}
                <div className="bg-white p-4 rounded-lg shadow-soft border border-trust-gray-100 hover:shadow-medium transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="bg-emergency-red-100 p-2 rounded-lg">
                      <Clock className="w-5 h-5 text-emergency-red-600" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-trust-gray-900 text-sm">Always Available</h5>
                      <p className="text-xs text-trust-gray-600">24/7 emergency lockout service</p>
                    </div>
                  </div>
                </div>

                {/* Professional Standard */}
                <div className="bg-white p-4 rounded-lg shadow-soft border border-trust-gray-100 hover:shadow-medium transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="bg-locksmith-red-100 p-2 rounded-lg">
                      <Shield className="w-5 h-5 text-locksmith-red-600" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-trust-gray-900 text-sm">Fully Insured</h5>
                      <p className="text-xs text-trust-gray-600">Complete peace of mind</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Testimonial Section */}
          <div className="mt-12 bg-gradient-to-br from-locksmith-red-50 to-trust-gray-50 p-8 rounded-2xl border border-locksmith-red-100">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="flex gap-1">
                  <Star className="w-6 h-6 text-accent-gold-500 fill-current" />
                  <Star className="w-6 h-6 text-accent-gold-500 fill-current" />
                  <Star className="w-6 h-6 text-accent-gold-500 fill-current" />
                  <Star className="w-6 h-6 text-accent-gold-500 fill-current" />
                  <Star className="w-6 h-6 text-accent-gold-500 fill-current" />
                </div>
              </div>
              <blockquote className="text-xl text-trust-gray-700 font-medium italic mb-4">
                "A family business you can trust. Professional, reliable, and always there when you need them most."
              </blockquote>
              <div className="text-sm text-trust-gray-600">
                <p className="font-semibold">Local London Customer</p>
                <p>Served by Terry's All Locks for 15+ years</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-locksmith-red-600 to-locksmith-black-800 rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">Our Promise to You</h3>
            <p className="text-xl text-red-100 max-w-3xl mx-auto leading-relaxed mb-6">
              When you choose Terry's All Locks, you're not just hiring a locksmith – 
              you're partnering with a family business that has built its reputation on 
              trust, reliability, and exceptional service for over three decades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:02086910596" className="bg-white text-locksmith-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors inline-flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Get In Touch Today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About