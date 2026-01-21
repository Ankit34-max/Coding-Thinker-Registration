import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Maya Agency</h2>
            <p className="text-lg text-gray-600 mb-6">
              We are a creative agency dedicated to helping businesses tell their stories through innovative design and strategic thinking. With years of experience in the industry, we understand what it takes to create compelling visual identities and digital experiences.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our team combines creativity with data-driven insights to deliver solutions that not only look great but also drive real business results. We believe in building long-term partnerships with our clients, working closely with them to understand their vision and bring it to life.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-2">10+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Our Values</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Creativity</h4>
                  <p className="text-gray-600">We push boundaries and think outside the box to create unique solutions.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Collaboration</h4>
                  <p className="text-gray-600">We work closely with our clients as partners in their success.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Excellence</h4>
                  <p className="text-gray-600">We strive for perfection in everything we do, from concept to execution.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;