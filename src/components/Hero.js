import React from 'react';
import ProfileImage from '../assets/profile.png'; 

const Hero = () => {
  return (
    // PERUBAHAN DI SINI:
    // 1. Menambahkan 'bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50' 
    //    untuk memberi background gradien yang halus.
    <section className="py-16 md:py-20 relative z-10 overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50" id="hero">
      
      {/* Blob Gradien Kiri (dibuat lebih besar) */}
      <div 
        className="absolute w-[500px] h-[500px] bg-purple-200 rounded-full 
                   opacity-30 -z-10 top-0 -left-32 filter blur-3xl"
      ></div>
      
      {/* Blob Gradien Kanan (dipindah ke kanan bawah & ganti warna) */}
      <div 
        className="absolute w-[400px] h-[400px] bg-orange-100 rounded-full 
                   opacity-40 -z-10 bottom-0 right-0 filter blur-3xl"
      ></div>

      <div className="container max-w-6xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-12">
        
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block bg-purple-100 text-purple-700 rounded-full px-4 py-1 text-sm font-semibold">
            UI/UX DESIGNER & WEB DEVELOPER
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold font-serif mt-4 text-gray-900">
            Gabriel Alfareslanda Riyadi
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Membantu brand tumbuh dan berkembang melalui desain yang berpusat pada pengguna dan pengalaman digital yang interaktif.
          </p>
          
          <div className="flex justify-center md:justify-start space-x-4 mt-8">
            <a 
              href="#portfolio" 
              className="bg-gradient-to-r from-purple-600 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:opacity-90 transition-all duration-300"
            >
              Lihat Karya
            </a>
            <a 
              href="#contact" 
              className="bg-white text-gray-800 px-6 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-100 transition-colors"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
        
        <div className="flex-1 mt-12 md:mt-0 flex justify-center relative">
          
          <img 
            src={ProfileImage} 
            alt="Gabriel Alfareslanda Riyadi" 
            className="w-80 h-80 md:w-96 md:h-96 rounded-lg shadow-xl object-cover" 
          />
          
          <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-purple-600 to-blue-500 p-4 rounded-full shadow-lg">
            {/* Saya ganti ikon SVG-nya dengan yang lebih mirip "roket" di desain */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;

