import { useState } from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setIsSubmitting(true)

    // In a real application, you would send this to a backend API
    // For now, we'll just simulate a submission
    setTimeout(() => {
      alert('Thank you for your message! We will get back to you soon.')
      setFormData({ name: '', email: '', phone: '', message: '' })
      setErrors({})
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block text-primary-gold font-semibold text-sm uppercase tracking-wider mb-4">
            Contact
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Get In <span className="text-primary-red">Touch</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary-gold to-primary-red mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
            Have a project in mind? Contact us today for a free consultation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-8">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-5 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all ${
                    errors.name ? 'border-red-500' : 'border-gray-300 focus:border-primary-gold'
                  }`}
                  placeholder="Your Name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-5 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all ${
                    errors.email ? 'border-red-500' : 'border-gray-300 focus:border-primary-gold'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-primary-gold transition-all"
                  placeholder="Your Phone Number"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-5 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-gold transition-all ${
                    errors.message ? 'border-red-500' : 'border-gray-300 focus:border-primary-gold'
                  }`}
                  placeholder="Tell us about your project..."
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary-red to-primary-darkRed text-white px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-primary-red/50 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-3xl font-extrabold text-gray-900 mb-8">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-gold rounded-full flex items-center justify-center">
                    <FaMapMarkerAlt className="text-gray-900" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                    <p className="text-gray-600">
                      214, North Avenue Colony,<br />
                      Sukhliya, Indore
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary-gold to-primary-lightGold rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <FaPhone className="text-gray-900" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600">
                      <a href="tel:9691244556" className="hover:text-primary-red transition-colors">
                        96912 44556
                      </a>
                      <br />
                      <a href="tel:7389453855" className="hover:text-primary-red transition-colors">
                        73894 53855
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary-gold to-primary-lightGold rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <FaEnvelope className="text-gray-900" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">
                      <a
                        href="mailto:dashoreconstruction@gmail.com"
                        className="hover:text-primary-red transition-colors"
                      >
                        dashoreconstruction@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary-gold to-primary-lightGold rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <FaMapMarkerAlt className="text-gray-900" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Website</h4>
                    <p className="text-gray-600">
                      <a
                        href="https://www.dashoreconstruction.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary-red transition-colors"
                      >
                        www.dashoreconstruction.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-2xl shadow-2xl border border-gray-200">
              <h3 className="text-3xl font-extrabold mb-6 text-gray-900">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-4 group">
                  <span className="text-primary-gold font-bold text-xl group-hover:scale-125 transition-transform">✓</span>
                  <span className="text-gray-900 text-lg">Experienced and skilled team</span>
                </li>
                <li className="flex items-start space-x-4 group">
                  <span className="text-primary-gold font-bold text-xl group-hover:scale-125 transition-transform">✓</span>
                  <span className="text-gray-900 text-lg">Quality assurance at every step</span>
                </li>
                <li className="flex items-start space-x-4 group">
                  <span className="text-primary-gold font-bold text-xl group-hover:scale-125 transition-transform">✓</span>
                  <span className="text-gray-900 text-lg">On-time project delivery</span>
                </li>
                <li className="flex items-start space-x-4 group">
                  <span className="text-primary-gold font-bold text-xl group-hover:scale-125 transition-transform">✓</span>
                  <span className="text-gray-900 text-lg">Competitive pricing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact