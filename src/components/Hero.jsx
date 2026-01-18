const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-primary-darkRed to-gray-900 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-gold/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-red/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Logo with Animation */}
        <div className="mb-8 flex justify-center animate-fade-in">
          <div className="relative">
            <div className="absolute inset-0 bg-primary-gold/20 rounded-full blur-2xl animate-pulse"></div>
            <img
              src="/logo.jpeg"
              alt="DASHORE CONSTRUCTION Logo"
              className="h-32 w-32 md:h-48 md:w-48 object-contain relative z-10 drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Company Name with Modern Typography */}
        <h1 className="text-6xl md:text-8xl font-extrabold mb-6 text-white tracking-tight">
          <span className="block mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            DASHORE
          </span>
          <span className="block text-primary-gold drop-shadow-lg">
            CONSTRUCTION
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-3xl text-gray-200 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
          Building Excellence, One Project at a Time
        </p>

        {/* Modern CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="group relative px-10 py-4 bg-primary-gold text-gray-900 rounded-full text-lg font-semibold overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-primary-gold/50"
          >
            <span className="relative z-10">View Our Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-lightGold to-primary-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="group px-10 py-4 border-2 border-primary-gold text-primary-gold rounded-full text-lg font-semibold backdrop-blur-sm bg-white/5 hover:bg-primary-gold hover:text-gray-900 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-primary-gold/30"
          >
            Get a Quote
          </button>
        </div>
      </div>

      {/* Modern Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-primary-gold text-sm font-medium">Scroll</span>
          <svg
            className="w-6 h-6 text-primary-gold"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Hero