import React, { useState, useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import Login from './components/Login';       // Import Login
import Register from './components/Register'; // Import Register
import Cart from './components/Cart';         // Import Cart
import './App.css'; 

// --- LANGKAH 1: DATA FOTO PROMO (Pastikan file ini ada di folder 'public') ---
const promoImages = [
  'Foto1.jpg', 
  'Foto2.jpg', 
  'Foto3.jpg'
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Logic ganti slide otomatis tiap 4 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promoImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % promoImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + promoImages.length) % promoImages.length);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Layout utama dengan scroll otomatis sesuai kebutuhan Mas Richard */}
        <main className="flex-grow container mx-auto px-4 py-8 overflow-y-auto" style={{ height: 'calc(100vh - 150px)' }}>
          
          <Routes>
            {/* 1. HALAMAN BERANDA */}
            <Route path="/" element={
              <div className="animate-page">
                {/* Hero Slider Section */}
                <div className="relative w-full h-[400px] overflow-hidden rounded-2xl mb-8 shadow-2xl group">
                  <div className="absolute inset-0 bg-black/30 z-10"></div>
                  <img 
                    src={`/${promoImages[currentSlide]}`} 
                    className="w-full h-full object-cover transition-transform duration-1000" 
                    alt="Promo Carlo BMR" 
                  />
                  
                  {/* Teks Overlay di Banner */}
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white px-4">
                    <h2 className="text-4xl font-bold mb-2 drop-shadow-lg text-center">CARLO BMR SHOP</h2>
                    <p className="text-xl text-yellow-400 font-semibold drop-shadow-md text-center">
                      Pusat Tenun & Pakaian Khas Toraja Terlengkap
                    </p>
                  </div>

                  {/* Tombol Navigasi Manual Slider */}
                  <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition">❮</button>
                  <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition">❯</button>
                </div>

                <h1 className="text-3xl font-bold text-center text-toraja-brown mb-4">Selamat Datang di Carlo BMR Shop</h1>
                <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
                  Menyediakan berbagai macam Kain Tenun, Pakaian Adat, dan Aksesori khas Toraja Utara. 
                  Silakan jelajahi katalog kami pada menu Produk.
                </p>
              </div>
            } />

            {/* 2. HALAMAN KATALOG PRODUK */}
            <Route path="/products" element={<ProductList />} />

            {/* 3. HALAMAN KERANJANG BELANJA */}
            <Route path="/cart" element={<Cart />} />

            {/* 4. HALAMAN MASUK (LOGIN) */}
            <Route path="/login" element={<Login />} />

            {/* 5. HALAMAN DAFTAR (REGISTER) */}
            <Route path="/register" element={<Register />} />

          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;