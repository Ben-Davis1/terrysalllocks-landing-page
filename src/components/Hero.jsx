import React from 'react'
import { Phone, Shield, Clock, CheckCircle, Star, MapPin, Award } from 'lucide-react'

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-locksmith-red-50 to-white section-padding">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2 bg-white px-2 sm:px-3 py-2 rounded-full shadow-soft">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-accent-gold-500" />
                <span className="font-medium text-trust-gray-700">32 Years Established</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-2 sm:px-3 py-2 rounded-full shadow-soft">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-locksmith-red-600" />
                <span className="font-medium text-trust-gray-700">Fully Insured</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-2 sm:px-3 py-2 rounded-full shadow-soft">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-emergency-red-600" />
                <span className="font-medium text-trust-gray-700">24/7 Service</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-trust-gray-900 leading-tight">
                <span className="text-gradient">Professional</span><br />
                Locksmith Services
              </h1>
              <p className="text-lg sm:text-xl text-trust-gray-600 leading-relaxed">
                Family-owned locksmith business serving London for over 32 years. 
                <strong className="text-locksmith-red-600"> "We want to make sure you're secure"</strong>
              </p>
            </div>

            {/* Key Benefits */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-locksmith-red-600 flex-shrink-0" />
                <span className="text-trust-gray-700">Emergency lockout service - we'll get you back in</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-locksmith-red-600 flex-shrink-0" />
                <span className="text-trust-gray-700">Lock installation, repair, and key cutting services</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-locksmith-red-600 flex-shrink-0" />
                <span className="text-trust-gray-700">Car, home, and business security solutions</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-locksmith-red-600 flex-shrink-0" />
                <span className="text-trust-gray-700">Covering most of London and surrounding areas</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:02086910596" className="btn-emergency flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Emergency Call Now
              </a>
              <a href="tel:07956289034" className="btn-secondary flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Mobile: 07956 289034
              </a>
            </div>

            {/* Contact Info */}
            <div className="bg-white p-6 rounded-lg shadow-soft border border-trust-gray-100">
              <h3 className="font-semibold text-trust-gray-900 mb-2">Contact Information</h3>
              <div className="space-y-2 text-trust-gray-600">
                <p><strong>Phone:</strong> 020 8691 0596</p>
                <p><strong>Mobile:</strong> 07956 289034</p>
                <p><strong>Email:</strong> terrysalllocks@aol.com</p>
                <p><strong>Address:</strong> 379 Brockley Road, London SE4 2PH</p>
              </div>
            </div>
          </div>

          {/* Right Column - Mobile-Optimized Storefront Images */}
          <div className="relative mt-8 lg:mt-0">
            {/* Mobile: Single Main Image Layout */}
            <div className="lg:hidden">
              <div className="relative group">
                <div className="relative bg-white p-2 rounded-xl shadow-lg">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src="/assets/pic1.jpg" 
                      alt="Terry's All Locks Professional Storefront - Established 1991" 
                      className="w-full h-56 sm:h-64 object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-locksmith-black-900/50 via-transparent to-transparent"></div>
                    
                    {/* Mobile-optimized overlay */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="bg-white/95 backdrop-blur-sm p-3 rounded-lg">
                        <div className="text-center">
                          <h4 className="font-bold text-trust-gray-900 text-base mb-1">Terry's All Locks</h4>
                          <p className="text-xs text-trust-gray-600">Professional Locksmith Services</p>
                          <div className="flex justify-center gap-1 mt-2">
                            <Star className="w-3 h-3 text-accent-gold-500 fill-current" />
                            <Star className="w-3 h-3 text-accent-gold-500 fill-current" />
                            <Star className="w-3 h-3 text-accent-gold-500 fill-current" />
                            <Star className="w-3 h-3 text-accent-gold-500 fill-current" />
                            <Star className="w-3 h-3 text-accent-gold-500 fill-current" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Trust Indicators - Simplified */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-lg shadow-soft border border-trust-gray-100">
                  <div className="text-center">
                    <div className="bg-locksmith-red-100 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Award className="w-4 h-4 text-locksmith-red-600" />
                    </div>
                    <div className="text-lg font-bold text-locksmith-red-600">32+</div>
                    <div className="text-xs text-trust-gray-600">Years Experience</div>
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-soft border border-trust-gray-100">
                  <div className="text-center">
                    <div className="bg-emergency-red-100 w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Clock className="w-4 h-4 text-emergency-red-600" />
                    </div>
                    <div className="text-lg font-bold text-emergency-red-600">24/7</div>
                    <div className="text-xs text-trust-gray-600">Emergency Service</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop: Complex Layout (Hidden on Mobile) */}
            <div className="hidden lg:block">
              <div className="relative group">
                {/* Professional Frame Border */}
                <div className="absolute -inset-2 bg-gradient-to-br from-locksmith-red-600 via-locksmith-red-700 to-locksmith-black-800 rounded-3xl blur-sm opacity-20 group-hover:opacity-30 transition-opacity"></div>
                
                {/* Main Image with Professional Treatment */}
                <div className="relative bg-white p-3 rounded-2xl shadow-xl">
                  <div className="relative overflow-hidden rounded-xl">
                    <img 
                      src="/assets/pic1.jpg" 
                      alt="Terry's All Locks Professional Storefront - Established 1991" 
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    
                    {/* Professional Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-locksmith-black-900/60 via-transparent to-transparent"></div>
                    
                    {/* Professional Badge Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-white/20">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-bold text-trust-gray-900 text-lg">Terry's All Locks</h4>
                            <p className="text-sm text-trust-gray-600">Professional Locksmith Services</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-accent-gold-500 fill-current" />
                            <Star className="w-4 h-4 text-accent-gold-500 fill-current" />
                            <Star className="w-4 h-4 text-accent-gold-500 fill-current" />
                            <Star className="w-4 h-4 text-accent-gold-500 fill-current" />
                            <Star className="w-4 h-4 text-accent-gold-500 fill-current" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Image - Elegant Positioning */}
                <div className="absolute -bottom-6 -right-6 w-40 h-32 z-10">
                  <div className="relative group/secondary">
                    <div className="absolute -inset-1 bg-gradient-to-br from-locksmith-red-500 to-locksmith-red-700 rounded-xl blur-sm opacity-40"></div>
                    <div className="relative bg-white p-2 rounded-lg shadow-xl">
                      <img 
                        src="/assets/pic2.jpg" 
                        alt="Terry's All Locks Shop Interior" 
                        className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover/secondary:scale-105" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-md"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Trust Indicators */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {/* Experience Badge */}
                <div className="trust-indicator bg-white p-4 rounded-xl shadow-soft border border-trust-gray-100 hover:shadow-medium">
                  <div className="flex items-center gap-3">
                    <div className="bg-locksmith-red-100 p-2 rounded-lg">
                      <Award className="w-5 h-5 text-locksmith-red-600" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-locksmith-red-600">32+</div>
                      <div className="text-xs text-trust-gray-600 font-medium">Years Experience</div>
                    </div>
                  </div>
                </div>

                {/* 24/7 Service Badge */}
                <div className="trust-indicator bg-white p-4 rounded-xl shadow-soft border border-trust-gray-100 hover:shadow-medium">
                  <div className="flex items-center gap-3">
                    <div className="bg-emergency-red-100 p-2 rounded-lg">
                      <Clock className="w-5 h-5 text-emergency-red-600" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-emergency-red-600">24/7</div>
                      <div className="text-xs text-trust-gray-600 font-medium">Emergency Service</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-accent-gold-400 to-accent-gold-500 p-3 rounded-full shadow-lg animate-bounce-subtle">
                <Shield className="w-6 h-6 text-white" />
              </div>
              
              {/* London Location Indicator */}
              <div className="absolute -top-4 -left-4 bg-gradient-to-br from-locksmith-red-600 to-locksmith-red-700 p-3 rounded-full shadow-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero