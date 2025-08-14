import React from 'react';
import { Volume2, Lightbulb, Settings, Monitor, Users, Calendar, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const equipmentServices = [
    {
      icon: <Volume2 className="w-10 h-10" />,
      title: "Sound Systems",
      description: "Professional audio equipment for crystal-clear sound delivery",
      features: [
        "Line Array Speaker Systems",
        "Wireless Microphone Systems",
        "Professional Mixing Consoles",
        "Audio Processing Equipment",
        "Monitor Systems",
        "Audio Recording Solutions"
      ],
      image: "https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: "Lighting Solutions",
      description: "Dynamic lighting systems to create the perfect ambiance",
      features: [
        "LED Moving Head Lights",
        "Wash & Spot Lighting",
        "Architectural Lighting",
        "Color Changing Systems",
        "Fog & Haze Machines",
        "Lighting Control Systems"
      ],
      image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: "Staging & Truss",
      description: "Robust staging platforms and truss systems for any venue",
      features: [
        "Modular Stage Platforms",
        "Aluminum Truss Systems",
        "Backdrop & Draping",
        "Rigging Equipment",
        "Safety Barriers",
        "Custom Stage Designs"
      ],
      image: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      icon: <Monitor className="w-10 h-10" />,
      title: "LED Screens",
      description: "High-resolution LED displays for impactful visual presentations",
      features: [
        "Indoor/Outdoor LED Walls",
        "Curved LED Displays",
        "Interactive Touch Screens",
        "Video Processing Systems",
        "Content Management",
        "Live Streaming Solutions"
      ],
      image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    }
  ];

  const managementServices = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Event Planning & Coordination",
      description: "Comprehensive event planning from concept to execution"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Timeline Management",
      description: "Detailed scheduling to ensure your event runs seamlessly"
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Technical Production",
      description: "Expert technical support and equipment operation"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Quality Assurance",
      description: "Rigorous testing and backup systems for reliability"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our Premium <span className="text-amber-400">Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive event equipment and management solutions for corporate events 
            and luxury weddings.
          </p>
        </div>
      </section>

      {/* Equipment Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Event <span className="text-amber-600">Equipment</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art equipment rentals with professional setup and operation.
            </p>
          </div>

          <div className="space-y-20">
            {equipmentServices.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="text-amber-600 mb-4">{service.icon}</div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="rounded-2xl shadow-2xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-600/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Event <span className="text-amber-600">Management</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Full-service event management to handle every aspect of your event.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {managementServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="text-amber-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-amber-600">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach to ensure your event exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision, requirements, and budget"
              },
              {
                step: "02",
                title: "Planning",
                description: "Detailed planning and equipment selection"
              },
              {
                step: "03",
                title: "Setup",
                description: "Professional installation and testing"
              },
              {
                step: "04",
                title: "Support",
                description: "On-site support throughout your event"
              }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl font-bold text-white">{process.step}</span>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-amber-200 -z-10">
                      <div className="absolute right-0 top-0 w-0 h-0 border-l-8 border-l-amber-200 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Elevate Your Event?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Let's discuss your requirements and create a customized solution 
            that brings your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-white text-amber-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/packages"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-600 transition-all duration-300"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;