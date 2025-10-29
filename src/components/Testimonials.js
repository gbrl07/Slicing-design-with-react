import React from 'react';
import LisaImg from '../assets/lisa.png';
import AlvinImg from '../assets/alvin.png';

const testimonialsData = [
  { 
    name: 'Achamd Alvin', 
    role: 'Frontend Developer', 
    quote: 'Saya sangat merekomendasikan Gabriel. Dia tidak hanya memiliki skill teknis yang kuat, tapi juga sangat user-friendly, komunikatif dan deliver hasil tepat waktu.', 
    img: AlvinImg
  },
  { 
    name: 'Lisa Won', 
    role: ' Owner Homestay 3 Putri', 
    quote: 'Dedikasi dan kreativitas yang dibawa Gabriel ke company kami sangat luar biasa. Dia berhasil meningkatkan konversi proyek kami berkat desainnya yang intuitif dan sangat solutif.', 
    img: LisaImg 
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24" id="testimonials">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold font-serif text-center text-gray-900">What They Say</h2>
        <p className="text-gray-600 text-center max-w-xl mx-auto mt-4">
          Apa yang mereka katakan tentang kerja sama dengan saya.
        </p>
        
        {/* Grid Testimoni (1 kolom di mobile, 2 di desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {testimonialsData.map((item) => (
            <div key={item.name} className="bg-white rounded-lg shadow-lg p-8">
              <p className="italic text-gray-600 text-lg">"{item.quote}"</p>
              <div className="flex items-center mt-6">
                {/* Ganti dengan <img> sungguhan */}
                <img src={item.img} alt={item.name} className="w-14 h-14 rounded-full object-cover" />
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;