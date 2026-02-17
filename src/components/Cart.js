import React, { useState } from 'react';

const Cart = () => {
  // 1. DATA KERANJANG (Sesuai Produk Unggulan Mas Richard)
  const [items, setItems] = useState([
    { id: 1, name: 'Kain Toraja Motif Tongkonan', price: 250000, quantity: 1, image: 'Kain.jpeg' },
    { id: 2, name: 'Tenun Toraja Premium', price: 500000, quantity: 1, image: 'Tenun.jpg' }
  ]);

  // 2. LOGIKA UPDATE JUMLAH 
  const updateQty = (id, delta) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  // 3. LOGIKA HAPUS ITEM 
  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // 4. HITUNG TOTAL HARGA
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // 5. LOGIKA CHECKOUT WHATSAPP
  const handleCheckout = () => {
    // Nomor HP Admin
    const adminPhone = "628127155605"; 
    const userName = localStorage.getItem('userName') || 'Pelanggan';

    let pesan = `*PESANAN BARU - CARLO BMR SHOP*\n`;
    pesan += `----------------------------------\n`;
    pesan += `Nama Pemesan: *${userName}*\n\n`;
    pesan += `*Daftar Belanja:*\n`;
    
    items.forEach((item, index) => {
      pesan += `${index + 1}. ${item.name} (${item.quantity}x) - Rp ${new Intl.NumberFormat('id-ID').format(item.price * item.quantity)}\n`;
    });
    
    pesan += `\n----------------------------------\n`;
    pesan += `*TOTAL PEMBAYARAN: Rp ${new Intl.NumberFormat('id-ID').format(total)}*\n`;
    pesan += `----------------------------------\n`;
    pesan += `Mohon instruksi selanjutnya untuk pengiriman kain tenun. Terima kasih!`;

    const linkWA = `https://wa.me/${adminPhone}?text=${encodeURIComponent(pesan)}`;
    window.open(linkWA, '_blank');
  };

  if (items.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-toraja-brown">
      <h2 className="text-3xl font-bold mb-4">Keranjang Kosong 🛒</h2>
      <p className="text-gray-500">Silakan pilih kain tenun terbaik kami di halaman Produk.</p>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-black text-toraja-brown">KERANJANG SAYA</h1>
        <span className="bg-yellow-400 text-toraja-brown px-4 py-1 rounded-full font-bold">
          {items.length} Item
        </span>
      </div>

      <div className="bg-white rounded-[2rem] shadow-2xl p-8 border border-gray-100">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col md:flex-row items-center justify-between border-b py-6 last:border-0 gap-6">
            <div className="flex items-center space-x-6 w-full">
              <img 
                src={`/${item.image}`} 
                className="w-28 h-28 object-cover rounded-2xl shadow-md border-2 border-gray-50" 
                onError={(e) => e.target.src = '/Kain.jpeg'} 
                alt={item.name}
              />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                <p className="text-toraja-brown font-black text-lg">
                  Rp {new Intl.NumberFormat('id-ID').format(item.price)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <div className="flex items-center bg-gray-100 rounded-xl p-1">
                <button onClick={() => updateQty(item.id, -1)} className="w-10 h-10 flex items-center justify-center font-bold text-xl hover:text-yellow-600">-</button>
                <span className="w-12 text-center font-black text-lg">{item.quantity}</span>
                <button onClick={() => updateQty(item.id, 1)} className="w-10 h-10 flex items-center justify-center font-bold text-xl hover:text-yellow-600">+</button>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-red-500 font-bold hover:bg-red-50 p-2 rounded-lg transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}

        <div className="mt-12 pt-8 border-t-2 border-dashed border-gray-200">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-bold text-gray-500">Total Pembayaran:</span>
            <span className="text-4xl font-black text-toraja-brown">
              Rp {new Intl.NumberFormat('id-ID').format(total)}
            </span>
          </div>
          
          <button 
            onClick={handleCheckout} 
            className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-black text-xl hover:shadow-[0_10px_20px_rgba(37,211,102,0.3)] transform hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-8 h-8" alt="WA" />
            CHECKOUT VIA WHATSAPP
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;