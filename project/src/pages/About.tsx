import React from 'react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">About Us</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-6">
            We are dedicated to providing accurate, up-to-date medical information to help you make informed decisions about your health. Our platform serves as a reliable resource for understanding common diseases, their symptoms, and treatment options.
          </p>
          
          <h2 className="text-2xl font-semibold mb-4">Our Commitment</h2>
          <p className="text-gray-700 mb-6">
            We strive to make medical knowledge accessible to everyone. Our content is carefully curated and reviewed by healthcare professionals to ensure accuracy and relevance.
          </p>
        </div>

        <div className="bg-[#E8F9FF] p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="bg-[#C5BAFF] rounded-full p-2 mr-4"></span>
              <div>
                <h3 className="font-semibold mb-1">Expert-Reviewed Content</h3>
                <p className="text-gray-700">All information is verified by medical professionals</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="bg-[#C5BAFF] rounded-full p-2 mr-4"></span>
              <div>
                <h3 className="font-semibold mb-1">Up-to-Date Information</h3>
                <p className="text-gray-700">Regular updates to reflect latest medical research</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="bg-[#C5BAFF] rounded-full p-2 mr-4"></span>
              <div>
                <h3 className="font-semibold mb-1">Easy to Understand</h3>
                <p className="text-gray-700">Complex medical terms explained in simple language</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;