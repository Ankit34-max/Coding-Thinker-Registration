import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Maya</h3>
            <p className="text-gray-400 mb-4">
              Creative solutions for modern businesses. We help brands tell their stories through innovative design and strategic thinking.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Brand Strategy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Digital Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Content Creation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Marketing Solutions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>hello@mayaagency.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Creative Street<br />New York, NY 10001</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Maya Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;