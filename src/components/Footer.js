import React from 'react';
import { FaDribbble, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 mt-16 md:mt-24">
      <div className="container max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="font-bold text-gray-900">
          Gabriel Alfareslanda Riyadi
        </div>
        <ul className="flex space-x-6 mt-4 md:mt-0">
          <li><a href="#about" className="text-sm text-gray-600 hover:text-purple-600">About</a></li>
          <li><a href="#skills" className="text-sm text-gray-600 hover:text-purple-600">Skills</a></li>
          <li><a href="#portfolio" className="text-sm text-gray-600 hover:text-purple-600">Portfolio</a></li>
        </ul>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" aria-label="Dribbble" className="text-gray-500 hover:text-purple-600">
            <FaDribbble size={20} />
          </a>
          <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-purple-600">
            <FaInstagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;