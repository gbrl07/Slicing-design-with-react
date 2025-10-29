import React from 'react';
import figmaLogo from '../assets/figma logo.png';
import reactLogo from '../assets/react logo.png';
import postgresqlLogo from '../assets/postgresql logo.png';
import htmlLogo from '../assets/html logo.png';
import cssLogo from '../assets/css logo.png';
import jsLogo from '../assets/js logo.png';

const skillsData = [
  { name: 'Figma', icon: figmaLogo },
  { name: 'React', icon: reactLogo },
  { name: 'Postgre SQL', icon: postgresqlLogo },
  { name: 'HTML', icon: htmlLogo },
  { name: 'CSS', icon: cssLogo },
  { name: 'JavaScript', icon: jsLogo },
];

const Skills = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50" id="skills">
      <div className="container max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 text-center font-serif">
          Keahlian
        </h2>
        <p className="text-lg text-gray-600 text-center max-w-xl mx-auto mt-4">
          Saya menguasai berbagai tools dan teknologi untuk membangun produk digital yang berkualitas.
        </p>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 mt-12">
          {skillsData.map((skill) => (
            <div 
              key={skill.name}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center justify-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <img 
                src={skill.icon} 
                alt={`${skill.name} logo`}
                className="w-16 h-16 md:w-20 md:h-20 object-contain" 
              />
              <p className="text-gray-800 font-semibold mt-4 text-center text-sm md:text-base">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
