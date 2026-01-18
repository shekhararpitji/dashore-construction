import ProjectCard from './ProjectCard'

const Portfolio = () => {
  // Sample projects - in a real application, these would come from an API or CMS
  const projects = [
    {
      id: 1,
      title: 'Modern Residential Complex',
      description: 'A stunning residential project featuring contemporary architecture',
      category: 'Residential',
      image: '/logo.jpeg',
    },
    {
      id: 2,
      title: 'Commercial Office Building',
      description: 'State-of-the-art office space designed for productivity and comfort',
      category: 'Commercial',
      image: '/logo.jpeg',
    },
    {
      id: 3,
      title: 'Industrial Warehouse',
      description: 'Large-scale warehouse facility with modern infrastructure',
      category: 'Industrial',
      image: '/logo.jpeg',
    },
    {
      id: 4,
      title: 'Luxury Villa Project',
      description: 'Premium residential villas with exquisite design and finishes',
      category: 'Residential',
      image: '/logo.jpeg',
    },
    {
      id: 5,
      title: 'Shopping Mall Renovation',
      description: 'Complete renovation of a shopping center with modern amenities',
      category: 'Commercial',
      image: '/logo.jpeg',
    },
    {
      id: 6,
      title: 'Industrial Manufacturing Plant',
      description: 'Full-scale manufacturing facility built to international standards',
      category: 'Industrial',
      image: '/logo.jpeg',
    },
  ]

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-gold font-semibold text-sm uppercase tracking-wider mb-4">
            Portfolio
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Our <span className="text-primary-red">Portfolio</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary-gold to-primary-red mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Showcasing our completed projects and construction excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              title={project.title}
              description={project.description}
              category={project.category}
            />
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-xl text-gray-600 mb-6 font-light">Want to see more of our work?</p>
          <button
            onClick={() => {
              const element = document.getElementById('contact')
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            className="group px-10 py-4 bg-gradient-to-r from-primary-red to-primary-darkRed text-black rounded-full hover:shadow-2xl hover:shadow-primary-red/50 transition-all duration-300 font-semibold transform hover:scale-110"
          >
            Contact Us for More Projects
          </button>
        </div>
      </div>
    </section>
  )
}

export default Portfolio