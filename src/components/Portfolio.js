import React from 'react';
import susvaraImg from '../assets/susvara.png';
import tenantinnImg from '../assets/tenantinn.png';
import ranjalokaImg from '../assets/ranjaloka.png';
import culturewayImg from '../assets/cultureway.png';

const portfolioData = [
  { 
    title: 'SusVara', 
    desc: 'Brand fashion website slow living yang mengedepankan sustainability dan penerapan  ', 
    img: susvaraImg, 
  },
  { 
    title: 'Tenantinn', 
    desc: 'Website untuk management hotel yang menyelesaikan permasalahan pemesanan, keuangan, dan berbagai masalah sesuai request pemilik hotel .', 
    img: tenantinnImg, 
  },
  { 
    title: 'Ranjaloka', 
    desc: 'Pembuatan design aplikasi perencanaan wisata yang lebih tertuju ke wisata hidden gem di seluruh Indonesia.', 
    img: ranjalokaImg, 
  },
    { 
    title: 'CultureWay', 
    desc: 'Website seni dan budaya yang menampilkan berbagai konten mengenai seni dan budaya di Indonesia dan juga menyediakan pemesanan tiket ke berbagai objek wisata seni dan budaya di seluruh Indonesia.', 
    img: culturewayImg, 
  },
];

const Portfolio = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50" id="portfolio">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold font-serif text-center text-gray-900">Portfolio Pilihan</h2>
        <p className="text-gray-600 text-center max-w-xl mx-auto mt-4">
          Beberapa proyek terbaik yang pernah saya kerjakan untuk klien dan perusahaan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
          {portfolioData.map((project) => (
            <div 
              key={project.title}
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            >

              <img src={project.img} alt={project.title} className="w-full h-48 object-cover" />
              
              <div className="p-6">
                <h3 className="font-semibold text-xl text-gray-900">{project.title}</h3>
                <p className="text-gray-600 mt-2 text-sm">{project.desc}</p>
                <a 
                  href={project.link} 
                  className="text-purple-600 font-semibold mt-4 inline-block hover:underline"
                >
                  Lihat Detail →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;

