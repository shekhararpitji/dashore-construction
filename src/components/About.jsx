const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-gold font-semibold text-sm uppercase tracking-wider mb-4">
            About Us
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            About <span className="text-primary-red">Us</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary-gold to-primary-red mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Your trusted partner in construction excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Side - Image */}
          <div className="order-2 md:order-1">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-gold to-primary-red rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <img
                src="/logo.jpeg"
                alt="DASHORE CONSTRUCTION"
                className="relative w-full h-auto rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-primary-gold to-primary-lightGold p-8 rounded-2xl shadow-2xl hidden md:block transform hover:scale-110 transition-transform">
                <div className="text-5xl font-extrabold text-gray-900">10+</div>
                <div className="text-gray-800 font-semibold">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 md:order-2">
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
              Building Dreams Into <span className="text-primary-red">Reality</span>
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              DASHORE CONSTRUCTION is a leading construction company dedicated to delivering
              high-quality construction projects with precision, professionalism, and excellence.
              With years of experience in the industry, we have built a reputation for
              reliability and outstanding craftsmanship.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              We specialize in residential and commercial construction, providing end-to-end
              solutions from planning to execution. Our team of skilled professionals is
              committed to transforming your vision into reality while maintaining the highest
              standards of quality and safety.
            </p>

            {/* Key Points */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-gold to-primary-lightGold rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Quality Assurance</h4>
                  <p className="text-gray-600">Rigorous quality control at every stage</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-gold to-primary-lightGold rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Expert Team</h4>
                  <p className="text-gray-600">Experienced professionals at your service</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-gold to-primary-lightGold rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Timely Delivery</h4>
                  <p className="text-gray-600">Projects completed on schedule</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About