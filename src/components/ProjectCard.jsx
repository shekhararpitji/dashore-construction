import { useState } from 'react'

const ProjectCard = ({ image, title, description, category }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 group cursor-pointer transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        // This could open a modal or navigate to project details
        console.log('Project clicked:', title)
      }}
    >
      <div className="aspect-w-16 aspect-h-12 bg-gray-200">
        <img
          src={image || '/logo.jpeg'}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-125"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-500">
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          {category && (
            <span className="inline-block bg-gradient-to-r from-primary-gold to-primary-lightGold text-gray-900 px-4 py-1.5 rounded-full text-xs font-bold mb-3 shadow-lg">
              {category}
            </span>
          )}
          <h3 className="text-2xl font-extrabold mb-2 group-hover:text-primary-gold transition-colors">{title}</h3>
          {description && (
            <p className="text-gray-200 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{description}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard