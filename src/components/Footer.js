import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-toraja-dark-brown text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kolom 1: Informasi Toko */}
          <div>
            <h3 className="text-xl font-bold text-yellow-300 mb-4">CARLO BMR SHOP</h3>
            <p className="mb-2">Toko Kain & Tenun Khas Toraja</p>
            <p className="mb-2">Jl  Poros Palopo ( Depan SPBU Bolu ) Tallunglipu, Toraja Utara, Sulsel</p>
            <p>WA: +62 888-1904-905</p>
          </div>

          {/* Kolom 2: Tautan Penting */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigasi</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-yellow-300 transition">Beranda</Link></li>
              <li><Link to="/products" className="hover:text-yellow-300 transition">Produk</Link></li>
              <li><Link to="/cart" className="hover:text-yellow-300 transition">Keranjang</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Sosial Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
              <a href="#" className="bg-yellow-300 text-toraja-brown p-2 rounded-full hover:scale-110 transition">
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
            <p className="mt-4 text-sm">© {new Date().getFullYear()} Carlo BMR Shop. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;