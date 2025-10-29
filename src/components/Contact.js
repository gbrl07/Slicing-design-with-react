import React from 'react';
import { FiMail, FiPhone } from 'react-icons/fi';

const Contact = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50" id="contact">

      <div className="container max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 flex flex-col md:flex-row gap-12">
          
          <div className="flex-1">
            <h2 className="text-3xl font-bold font-serif text-gray-900">Tertarik Kolaborasi?</h2>
            <p className="text-gray-600 mt-4">
              Saya selalu terbuka untuk berdiskusi tentang proyek baru, ide kreatif, atau peluang lainnya.
            </p>
            <div className="mt-8 space-y-4">
              <p className="flex items-center text-gray-700">
                <FiMail className="w-5 h-5 text-purple-600 mr-3" />
                gabrielriyadi715@gmail.com
              </p>
              <p className="flex items-center text-gray-700">
                <FiPhone className="w-5 h-5 text-purple-600 mr-3" />
                085602386500
              </p>
            </div>
          </div>
          
          <form className="flex-1 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama</label>
              <input type="text" id="name" placeholder="Nama Anda" className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" placeholder="Email Anda" className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Pesan</label>
              <textarea id="message" rows="4" placeholder="Pesan Anda..." className="mt-1 w-full border border-gray-300 rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500"></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:opacity-90 transition-opacity"
            >
              Kirim Pesan
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
