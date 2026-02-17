import React, { useState } from 'react';

const ProductList = () => {
  // DATA SESUAI PHPMYADMIN & FILE DI FOLDER PUBLIC MAS RICHARD
  const [products] = useState([
    { id: 1, name: 'Kain Toraja Motif Tongkonan', price: 250000, image_url: 'Kain.jpeg', description: 'Kain khas Toraja dengan motif Tongkonan yang ikonik.' },
    { id: 2, name: 'Tenun Toraja Premium', price: 500000, image_url: 'Tenun.jpg', description: 'Tenun tradisional dengan warna khas Toraja.' },
    { id: 3, name: 'Baju Adat Toraja', price: 750000, image_url: 'Baju.jpeg', description: 'Pakaian adat untuk acara formal.' },
    { id: 4, name: 'Kalung Manik-Manik Toraja', price: 150000, image_url: 'Aksesoris.jpeg', description: 'Aksesoris kalung tradisional.' },
    { id: 5, name: 'Blanket Toraja', price: 350000, image_url: 'Blanket.jpg', description: 'Selimut dengan motif Toraja.' },
    { id: 6, name: 'Sepu\' Toraja', price: 450000, image_url: 'Sepu\'.jpg', description: 'Sepu\' khas Toraja untuk acara adat.' },
    { id: 7, name: 'Pasta Sablon', price: 125000, image_url: 'PastaSablon.jpg', description: 'Pasta sablon berkualitas untuk tekstil.' },
    { id: 8, name: 'Lukisan Alam Toraja', price: 650000, image_url: 'Lukisan.jpg', description: 'Lukisan pemandangan alam dan Tongkonan.' }
  ]);

  return (
    <div className="container mx-auto px-6 py-10 bg-white min-h-screen">
      <h1 className="text-3xl font-black mb-8 text-[#8B4513] border-b-4 border-yellow-400 inline-block uppercase tracking-tighter">
        Koleksi Produk
      </h1>

      {/* GRID DAFTAR PRODUK */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col hover:scale-[1.03] transition-all duration-300">
            <div className="relative h-64 overflow-hidden">
              {/* Memanggil gambar langsung dari folder public/ */}
              <img 
                src={`/${p.image_url}`} 
                alt={p.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x400/8B4513/FFFFFF?text=Carlo+BMR'; }}
              />
              <div className="absolute top-3 left-3 bg-yellow-400 text-[#8B4513] text-[10px] font-black px-3 py-1 rounded-full uppercase shadow-sm">
                Ready Stock
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-1 leading-tight">{p.name}</h3>
              <p className="text-xs text-gray-400 mb-4 line-clamp-2 italic">{p.description}</p>
              
              <div className="mt-auto">
                <p className="text-2xl font-black text-[#8B4513] mb-4">
                  Rp {new Intl.NumberFormat('id-ID').format(p.price)}
                </p>
                <button 
                  onClick={() => alert(`${p.name} ditambahkan ke simulasi keranjang!`)}
                  className="w-full bg-[#8B4513] text-white font-bold py-3 rounded-2xl hover:bg-opacity-90 transition-all shadow-md uppercase text-sm tracking-widest"
                >
                  + Keranjang
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;