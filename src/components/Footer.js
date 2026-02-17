import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  // Nomor WhatsApp 
  const whatsappNumber = "628127155605";
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-toraja-dark-brown text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kolom 1: Informasi Toko */}
          <div>
            <h3 className="text-xl font-bold text-yellow-300 mb-4 uppercase tracking-tighter">CARLO BMR SHOP</h3>
            <p className="mb-2 font-medium">Toko Kain & Tenun Khas Toraja</p>
            <p className="mb-2 text-sm text-gray-300 leading-relaxed">
              Jl Poros Palopo ( Depan SPBU Bolu ) Tallunglipu, Toraja Utara, Sulsel
            </p>
            <p className="text-yellow-300 font-bold">WA: +{whatsappNumber}</p>
          </div>

          {/* Kolom 2: Tautan Penting */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-600 inline-block pb-1">Navigasi</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-yellow-300 transition-colors">Beranda</Link></li>
              <li><Link to="/products" className="hover:text-yellow-300 transition-colors">Produk</Link></li>
              <li><Link to="/cart" className="hover:text-yellow-300 transition-colors">Keranjang</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Sosial Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-600 inline-block pb-1">Ikuti Kami</h3>
            <div className="flex space-x-4">
              {/* Perbaikan Error Vercel: Menggunakan link WA asli, bukan "#" */}
              <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-yellow-300 text-toraja-brown p-3 rounded-full hover:scale-110 hover:bg-yellow-400 transition-all shadow-md"
              >
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                  className="w-6 h-6" 
                  alt="WhatsApp Admin" 
                />
              </a>
            </div>
            <p className="mt-6 text-xs text-gray-400">
              © {currentYear} Carlo BMR Shop. Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;