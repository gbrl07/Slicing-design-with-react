import React from 'react';
import { FiUser, FiCheckCircle } from 'react-icons/fi'; 

const About = () => {
  return (
    <section className="py-16 md:py-24" id="about">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-start gap-8">
          

          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-purple-100 rounded-lg flex items-center justify-center">
              <FiUser className="w-10 h-10 text-purple-600" />
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold font-serif text-gray-900">Tentang Saya</h2>
            <p className="text-gray-600 mt-4 text-base leading-relaxed">
              Halo! Saya seorang desainer dan developer yang sekarang masi berkuliah di Universitas Negeri Surabaya. Saya berdomisili di Surabaya, Jawa Timur. Dengan pengalaman merancang dan membangun website dan aplikasi mobile, saya memiliki keinginan untuk menciptakan antarmuka yang bersih, intuitif, dan fungsional yang tidak hanya terlihat bagus tetapi juga memberikan pengalaman pengguna yang luar biasa, serta lebih meningkatkan keterampilan saya di bidang UI/UX Design dan Web Development.
            </p>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 mt-6">
              <li className="flex items-center text-gray-700">
                <FiCheckCircle className="w-5 h-5 text-purple-600 mr-2 flex-shrink-0" />
                Kepemimpinan
              </li>
              <li className="flex items-center text-gray-700">
                <FiCheckCircle className="w-5 h-5 text-purple-600 mr-2 flex-shrink-0" />
                Problem Solving
              </li>
              <li className="flex items-center text-gray-700">
                <FiCheckCircle className="w-5 h-5 text-purple-600 mr-2 flex-shrink-0" />
                Team Management & Adaptif
              </li>
              <li className="flex items-center text-gray-700">
                <FiCheckCircle className="w-5 h-5 text-purple-600 mr-2 flex-shrink-0" />
                Inovative
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;