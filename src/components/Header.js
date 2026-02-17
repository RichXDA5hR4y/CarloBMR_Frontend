import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  // Membaca status login dari localStorage
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');

  const handleLogout = () => {
    // Hapus data agar kembali ke mode "Belum Login"
    localStorage.clear(); 
    alert("Berhasil keluar dari akun Carlo BMR.");
    // Menggunakan window.location agar halaman refresh dan state bersih
    window.location.href = "/login"; 
  };

  return (
    <header className="bg-[#8B4513] text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* LOGO */}
          <Link to="/" className="text-2xl font-black text-yellow-300 tracking-tighter hover:scale-105 transition-transform">
            CARLO BMR SHOP
          </Link>
          
          {/* MENU NAVIGASI LENGKAP */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="font-bold hover:text-yellow-300 transition">Beranda</Link>
            <Link to="/products" className="font-bold hover:text-yellow-300 transition">Produk</Link>
            <Link to="/cart" className="font-bold hover:text-yellow-300 transition relative">
              Keranjang
              <span className="absolute -top-2 -right-3 bg-red-500 text-[10px] px-1.5 py-0.5 rounded-full font-bold">!</span>
            </Link>

            {/* LOGIKA TAMPILAN LOGIN / LOGOUT */}
            {token ? (
              <div className="flex items-center space-x-4 border-l-2 border-gray-600 pl-6">
                <span className="text-yellow-400 font-black italic">
                  Halo, {userName}
                </span>
                <button 
                  onClick={handleLogout}
                  className="bg-red-600 px-4 py-2 rounded-xl font-bold hover:bg-red-700 shadow-md transition"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="font-bold hover:text-yellow-300 transition">Masuk</Link>
                <Link 
                  to="/register" 
                  className="bg-yellow-500 text-[#8B4513] px-5 py-2 rounded-xl font-black hover:bg-yellow-400 shadow-md transition"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;