import React from 'react';
import { Check, Star, ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Packages = () => {
  const packages = [
    {
      name: "Essential",
      price: "RM 5,000",
      duration: "Half Day Event",
      description: "Perfect for intimate gatherings and small corporate meetings",
      features: [
        "Basic Sound System (up to 100 pax)",
        "Wireless Microphones (2 units)",
        "Basic Lighting Setup",
        "Small LED Screen (55 inch)",
        "Basic Setup & Operation",
        "4 Hours Technical Support"
      ],
      color: "from-blue-500 to-indigo-600",
      popular: false
    },
    {
      name: "Professional",
      price: "RM 12,000",
      duration: "Full Day Event",
      description: "Ideal for corporate events and medium-scale weddings",
      features: [
        "Professional Sound System (up to 300 pax)",
        "Wireless Microphones (4 units)",
        "Dynamic Lighting Package",
        "Large LED Screen (85 inch)",
        "Stage Platform (4x3 meters)",
        "Truss System",
        "Professional Setup & Testing",
        "8 Hours Technical Support",
        "Basic Event Coordination"
      ],
      color: "from-amber-500 to-orange-600",
      popular: true
    },
    {
      name: "Premium",
      price: "RM 25,000",
      duration: "Full Event Management",
      description: "Comprehensive solution for luxury weddings and major corporate events",
      features: [
        "Premium Sound System (up to 500 pax)",
        "Wireless Microphones (6 units)",
        "Advanced Lighting Design",
        "LED Video Wall (3x2 meters)",
        "Custom Stage Design",
        "Complete Truss Framework",
        "Fog & Special Effects",
        "Full Event Planning",
        "12 Hours Technical Support",
        "Dedicated Event Manager",
        "Backup Equipment Included"
      ],
      color: "from-purple-500 to-indigo-600",
      popular: false
    }
  ];

  const addOns = [
    { name: "Additional LED Screen", price: "RM 800/day" },
    { name: "Live Streaming Setup", price: "RM 1,500/day" },
    { name: "Photography Lighting", price: "RM 600/day" },
    { name: "Extended Hours Support", price: "RM 300/hour" },
    { name: "Additional Wireless Mics", price: "RM 150/unit/day" },
    { name: "Custom Branding Setup", price: "RM 1,200/event" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Service <span className="text-amber-400">Packages</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the perfect package for your event or customize a solution 
            that meets your specific requirements.
          </p>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 ${
                  pkg.popular ? 'ring-4 ring-amber-400' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-amber-400 text-gray-900 px-6 py-2 rounded-full font-bold text-sm flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>MOST POPULAR</span>
                    </div>
                  </div>
                )}

                <div className={`bg-gradient-to-r ${pkg.color} p-8 text-white`}>
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-white/90 mb-4">{pkg.duration}</p>
                  <div className="text-4xl font-bold mb-2">{pkg.price}</div>
                  <p className="text-white/90">{pkg.description}</p>
                </div>

                <div className="p-8">
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-3">
                    <Link
                      to="/contact"
                      className={`w-full bg-gradient-to-r ${pkg.color} text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2`}
                    >
                      <span>Choose Package</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href="tel:+60123456789"
                      className="w-full border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:border-gray-400 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Discuss Details</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Additional <span className="text-amber-600">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enhance your package with our premium add-on services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900">{addon.name}</h3>
                  <span className="text-amber-600 font-bold">{addon.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Need a custom package? We'll create a tailored solution for your specific needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-amber-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-amber-700 transition-colors"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-amber-600">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What's included in the setup and technical support?",
                answer: "Our team handles complete equipment setup, testing, and provides on-site technical support throughout your event. We ensure everything runs smoothly from start to finish."
              },
              {
                question: "Can I customize a package based on my specific needs?",
                answer: "Absolutely! We specialize in creating tailored solutions. Contact us to discuss your requirements and we'll design a package that fits your event perfectly."
              },
              {
                question: "Do you provide backup equipment?",
                answer: "Yes, our Professional and Premium packages include backup equipment to ensure your event continues seamlessly in case of any technical issues."
              },
              {
                question: "How far in advance should I book?",
                answer: "We recommend booking at least 4-6 weeks in advance for optimal equipment availability and planning time, especially during peak wedding and corporate event seasons."
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Kuala Lumpur and surrounding areas. For events outside these areas, additional transportation charges may apply."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Book Your Package?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Contact us today for a detailed consultation and personalized quote 
            for your upcoming event.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-amber-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Get Started Now
            </Link>
            <a
              href="tel:+60123456789"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-amber-600 transition-all duration-300"
            >
              Call: +60 12-345 6789
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Packages;