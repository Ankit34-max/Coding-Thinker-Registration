import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'Brand Strategy',
      description: 'Develop comprehensive brand strategies that resonate with your target audience and drive business growth.'
    },
    {
      title: 'Digital Design',
      description: 'Create stunning digital experiences that engage users and deliver measurable results.'
    },
    {
      title: 'Content Creation',
      description: 'Produce compelling content that tells your story and connects with your audience.'
    },
    {
      title: 'Marketing Solutions',
      description: 'Implement data-driven marketing strategies that increase visibility and drive conversions.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of creative services to help your business succeed.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;