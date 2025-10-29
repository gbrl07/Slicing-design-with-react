import React, { useState } from 'react';
// Dribbble dihapus, Linkedin ditambahkan
import { FaInstagram, FaLinkedin } from 'react-icons/fa'; 
import { HiMenu, HiX } from 'react-icons/hi';
// Ikon Email (FiMail) diimpor
import { FiMail } from 'react-icons/fi';
// Impor gambar profil Anda
import ProfileImage from '../assets/profile.png';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  return (
    <nav className="py-6 relative z-20">
      <div className="container max-w-6xl mx-auto px-4 flex justify-between items-center">
        
        {/* FOTO PROFIL DITAMBAHKAN DI SINI */}
        <div className="flex items-center space-x-3">
          <img 
            src={ProfileImage} 
            alt="Profil" 
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="font-bold text-xl text-gray-900">
            Gabriel Alfareslanda Riyadi
          </span>
        </div>
        
        <ul className="hidden md:flex space-x-8">
          <li><a href="#about" className="text-gray-700 hover:text-purple-600">About</a></li>
          <li><a href="#skills" className="text-gray-700 hover:text-purple-600">Skills</a></li>
          <li><a href="#portfolio" className="text-gray-700 hover:text-purple-600">Portfolio</a></li>
          <li><a href="#contact" className="text-gray-700 hover:text-purple-600">Contact</a></li>
        </ul>
        
        <div className="hidden md:flex space-x-4 items-center">
          <a href="mailto:gabriel.alfareslanda@email.com" aria-label="Email" className="text-gray-600 hover:text-purple-600">
            <FiMail size={20} />
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Instagram" 
            className="text-gray-600 hover:text-purple-600"
          >
            <FaInstagram size={20} />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="LinkedIn" 
            className="text-gray-600 hover:text-purple-600"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
        
        <div className="md:hidden" onClick={handleClick}>
          {nav ? <HiX size={24} /> : <HiMenu size={24} />}
        </div>
      </div>

      {/* Menu Mobile */}
      <ul className={nav ? 'md:hidden absolute top-full left-0 w-full bg-white shadow-md z-30 flex flex-col items-center py-4' : 'hidden'}>
        <li className="py-2"><a href="#about" onClick={handleClick} className="text-gray-700 hover:text-purple-600">About</a></li>
        <li className="py-2"><a href="#skills" onClick={handleClick} className="text-gray-700 hover:text-purple-600">Skills</a></li>
        <li className="py-2"><a href="#portfolio" onClick={handleClick} className="text-gray-700 hover:text-purple-600">Portfolio</a></li>
        <li className="py-2"><a href="#contact" onClick={handleClick} className="text-gray-700 hover:text-purple-600">Contact</a></li>
        <li className="py-4 flex space-x-6">
          <a href="mailto:gabriel.alfareslanda@email.com" aria-label="Email" className="text-gray-600 hover:text-purple-600">
            <FiMail size={22} />
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="Instagram" 
            className="text-gray-600 hover:text-purple-600"
          >
            <FaInstagram size={22} />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="LinkedIn" 
            className="text-gray-600 hover:text-purple-600"
          >
            <FaLinkedin size={22} />
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

