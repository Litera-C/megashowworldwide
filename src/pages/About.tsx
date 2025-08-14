import React from 'react';
import { Award, Users, Target, Clock, CheckCircle, Star } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for perfection in every event, ensuring premium quality and attention to detail."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Partnership",
      description: "Building long-term relationships with our clients through trust and exceptional service."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation",
      description: "Staying ahead with the latest technology and creative solutions for memorable events."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Reliability",
      description: "Consistent delivery and 24/7 support to ensure your event runs flawlessly."
    }
  ];

  const achievements = [
    "500+ successful events delivered",
    "100+ satisfied corporate clients",
    "Premium equipment partnerships",
    "24/7 technical support",
    "Certified event management team",
    "ISO quality standards compliance"
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-amber-400">MEGA SHOW</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your trusted partner in creating exceptional events with premium equipment 
            and professional management services.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-amber-600">Story</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                MEGA SHOW WORLDWIDE SDN BHD was founded with a vision to revolutionize 
                the event industry in Malaysia. We recognized the need for a comprehensive, 
                premium service provider that could handle everything from equipment rental 
                to full event management.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Over the years, we have built our reputation on delivering exceptional 
                experiences for corporate clients and luxury weddings. Our commitment to 
                quality, innovation, and customer satisfaction has made us the preferred 
                choice for discerning clients who demand nothing but the best.
              </p>
              <p className="text-lg text-gray-600">
                Today, we stand as Malaysia's premier one-stop center for event equipment 
                and management, trusted by leading corporations and affluent couples for 
                their most important occasions.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Our team at work"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-amber-500 to-orange-600 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-2xl font-bold">5+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional event equipment and management services that exceed 
                client expectations, creating memorable experiences through innovation, 
                quality, and unwavering commitment to excellence.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be Southeast Asia's most trusted and innovative event solutions provider, 
                setting new standards in the industry while building lasting partnerships 
                with our clients and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Core <span className="text-amber-600">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide every decision we make and every 
              service we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group hover:bg-gray-50 p-6 rounded-2xl transition-all duration-300"
              >
                <div className="text-amber-600 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Our Achievements
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Recognition and milestones that reflect our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
              >
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-white flex-shrink-0" />
                  <span className="text-white font-semibold">{achievement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Meet Our <span className="text-amber-600">Expert Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated professionals bring years of experience and passion 
              to every event we manage.
            </p>
          </div>

          <div className="bg-white p-12 rounded-2xl shadow-xl text-center">
            <Users className="w-16 h-16 text-amber-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Professional Excellence
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our team consists of certified event managers, technical specialists, 
              and creative professionals who work together to bring your vision to life. 
              With extensive experience in corporate events and luxury weddings, 
              we ensure every detail is perfectly executed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;