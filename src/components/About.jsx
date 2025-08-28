import React from 'react';

const About = () => {
  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Medical team"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About MedCare Hospital</h2>
            <p className="text-lg text-gray-600 mb-4">
              Founded in 1985, MedCare Hospital has been at the forefront of healthcare innovation 
              for over three decades. We combine cutting-edge medical technology with compassionate 
              care to deliver exceptional patient experiences.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our team of over 500 healthcare professionals includes world-renowned specialists, 
              dedicated nurses, and support staff committed to your health and well-being.
            </p>
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">500+</div>
                <div className="text-gray-600">Medical Staff</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">50K+</div>
                <div className="text-gray-600">Patients Treated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">25+</div>
                <div className="text-gray-600">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;