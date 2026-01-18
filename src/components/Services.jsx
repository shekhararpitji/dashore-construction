import { FaBuilding, FaHome, FaWarehouse, FaIndustry, FaTools, FaHammer } from 'react-icons/fa'

const Services = () => {
  const services = [
    {
      icon: <FaHome size={40} />,
      title: 'Residential Construction',
      description: 'Building beautiful homes with attention to detail and quality craftsmanship for your family.',
    },
    {
      icon: <FaBuilding size={40} />,
      title: 'Commercial Construction',
      description: 'Creating functional and impressive commercial spaces that meet your business needs.',
    },
    {
      icon: <FaWarehouse size={40} />,
      title: 'Industrial Projects',
      description: 'Expert solutions for industrial facilities with focus on efficiency and durability.',
    },
    {
      icon: <FaIndustry size={40} />,
      title: 'Renovation & Remodeling',
      description: 'Transforming existing spaces with modern designs and updated functionality.',
    },
    {
      icon: <FaTools size={40} />,
      title: 'Architectural Design',
      description: 'Collaborative design services to bring your vision to life from concept to completion.',
    },
    {
      icon: <FaHammer size={40} />,
      title: 'Construction Management',
      description: 'Full project management ensuring timelines, budgets, and quality standards are met.',
    },
  ]

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-gold font-semibold text-sm uppercase tracking-wider mb-4">
            Services
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Our <span className="text-primary-red">Services</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary-gold to-primary-red mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Comprehensive construction solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border border-gray-100 hover:border-primary-gold/30"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-gold/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-gold to-primary-lightGold rounded-xl flex items-center justify-center mb-6 text-gray-900 group-hover:scale-110 transition-transform shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-red transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services