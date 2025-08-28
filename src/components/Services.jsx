import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🏥',
      title: 'Emergency Care',
      description: '24/7 emergency services with state-of-the-art equipment and expert medical staff.'
    },
    {
      icon: '👨‍⚕️',
      title: 'Specialist Consultation',
      description: 'Access to top specialists across all medical fields for comprehensive care.'
    },
    {
      icon: '🔬',
      title: 'Laboratory Services',
      description: 'Advanced diagnostic laboratories delivering accurate results quickly.'
    },
    {
      icon: '💊',
      title: 'Pharmacy',
      description: 'Full-service pharmacy with prescription medications and expert consultation.'
    },
    {
      icon: '📱',
      title: 'Telemedicine',
      description: 'Consult with doctors from the comfort of your home via secure video calls.'
    },
    {
      icon: '🦷',
      title: 'Dental Care',
      description: 'Complete dental services including cleaning, fillings, and cosmetic procedures.'
    }
  ];

  return (
    <section id="services" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">Comprehensive healthcare services tailored to your needs</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;