import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Creative Solutions for
            <span className="block text-gray-600">Modern Businesses</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We help brands tell their stories through innovative design, strategic thinking, and exceptional digital experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors font-medium text-lg">
              Start Your Project
            </button>
            <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-900 hover:text-white transition-colors font-medium text-lg">
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;