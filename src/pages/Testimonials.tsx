import React from 'react';
import { Star, Quote, Building, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      position: "Event Director",
      company: "Petronas Corporation",
      type: "corporate",
      rating: 5,
      text: "MEGA SHOW WORLDWIDE transformed our annual gala into an unforgettable experience. Their attention to detail and professional execution exceeded our expectations. The sound quality was crystal clear, and the lighting created the perfect ambiance for our 500 guests.",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      event: "Annual Corporate Gala"
    },
    {
      id: 2,
      name: "David & Michelle Wong",
      position: "Newlyweds",
      company: "Grand Hyatt Kuala Lumpur",
      type: "wedding",
      rating: 5,
      text: "Our wedding at the Grand Hyatt was absolutely magical thanks to MEGA SHOW. They handled everything from the ceremony sound system to the reception lighting. The LED screens displaying our photo slideshow brought tears to our families' eyes. Highly recommended!",
      image: "https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      event: "Luxury Wedding Reception"
    },
    {
      id: 3,
      name: "James Lim",
      position: "Marketing Manager",
      company: "Samsung Malaysia",
      type: "corporate",
      rating: 5,
      text: "The product launch event was a huge success! MEGA SHOW's LED video wall technology showcased our new products beautifully. Their technical team was incredibly professional and handled last-minute changes seamlessly.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      event: "Product Launch Event"
    },
    {
      id: 4,
      name: "Priya & Raj Patel",
      position: "Couple",
      company: "Shangri-La Hotel",
      type: "wedding",
      rating: 5,
      text: "From our initial consultation to the final dance, MEGA SHOW made our dream wedding come true. The outdoor setup was flawless despite the weather concerns, and their backup plans gave us complete peace of mind. Our guests are still talking about the amazing atmosphere!",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      event: "Garden Wedding Ceremony"
    },
    {
      id: 5,
      name: "Robert Tan",
      position: "CEO",
      company: "Malaysian Chamber of Commerce",
      type: "corporate",
      rating: 5,
      text: "MEGA SHOW has been our go-to partner for all major events for the past three years. Their consistency in delivering high-quality equipment and services is remarkable. The team is professional, punctual, and always goes the extra mile.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      event: "Annual Business Summit"
    },
    {
      id: 6,
      name: "Lisa & Ahmad Rahman",
      position: "Newlyweds",
      company: "The Majestic Hotel",
      type: "wedding",
      rating: 5,
      text: "Our multi-cultural wedding required careful coordination and MEGA SHOW delivered perfectly. They seamlessly integrated traditional and modern elements, ensuring both families felt honored. The sound system worked flawlessly for both ceremonies.",
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      event: "Cultural Wedding Celebration"
    }
  ];

  const stats = [
    { number: "98%", label: "Client Satisfaction Rate" },
    { number: "95%", label: "Repeat Customers" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "24hr", label: "Response Time" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Client <span className="text-amber-400">Testimonials</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Hear what our valued clients say about their experience with 
            MEGA SHOW WORLDWIDE's premium event services.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/90 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              What Our Clients <span className="text-amber-600">Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real experiences from real clients who trusted us with their most important events.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-6">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${
                      testimonial.type === 'corporate' ? 'bg-blue-500' : 'bg-pink-500'
                    }`}>
                      {testimonial.type === 'corporate' ? (
                        <Building className="w-3 h-3 text-white" />
                      ) : (
                        <Heart className="w-3 h-3 text-white" />
                      )}
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                    <p className="text-gray-600 text-sm">{testimonial.position}</p>
                    <p className="text-gray-500 text-sm">{testimonial.company}</p>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-amber-400/30" />
                  <p className="text-gray-700 leading-relaxed mb-4 relative z-10">
                    {testimonial.text}
                  </p>
                  <div className="text-sm text-amber-600 font-semibold">
                    {testimonial.event}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Video <span className="text-amber-600">Testimonials</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See and hear directly from our satisfied clients about their event experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Corporate Gala Success",
                client: "Petronas Corporation",
                thumbnail: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              },
              {
                title: "Perfect Wedding Day",
                client: "David & Michelle Wong",
                thumbnail: "https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              },
              {
                title: "Product Launch Excellence",
                client: "Samsung Malaysia",
                thumbnail: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              }
            ].map((video, index) => (
              <div
                key={index}
                className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold mb-1">{video.title}</h3>
                  <p className="text-gray-200 text-sm">{video.client}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Trusted by <span className="text-amber-600">Leading Brands</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[
              "Petronas", "Samsung", "Grand Hyatt", "Shangri-La", "The Majestic", "Chamber of Commerce"
            ].map((brand, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-200 h-16 rounded-lg flex items-center justify-center">
                  <span className="text-gray-600 font-semibold text-sm">{brand}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join Our Happy Clients?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Experience the same level of excellence and professionalism that has made 
            our clients trust us with their most important events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-white text-amber-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              <span>Start Your Event</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+60123456789"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-600 transition-all duration-300"
            >
              Call for Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;