import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });

  const handleRegister = (e) => {
    e.preventDefault();
    
    // MENYIMPAN DATA 
    localStorage.setItem('registeredName', formData.name);
    localStorage.setItem('registeredEmail', formData.email);
    
    alert(`Akun ${formData.name} berhasil didaftarkan! Silakan login.`);
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleRegister} className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-lg border-t-8 border-yellow-500">
        <h2 className="text-3xl font-black text-toraja-brown text-center mb-6">DAFTAR PELANGGAN</h2>
        <div className="space-y-4">
          <input type="text" placeholder="Nama Lengkap" onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full border-2 p-3 rounded-xl focus:border-yellow-400 outline-none" required />
          <input type="email" placeholder="Email (Contoh: customer@carlobmr.com)" onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border-2 p-3 rounded-xl focus:border-yellow-400 outline-none" required />
          <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full border-2 p-3 rounded-xl focus:border-yellow-400 outline-none" required />
          <input type="text" placeholder="Nomor WhatsApp (Aktif)" onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full border-2 p-3 rounded-xl focus:border-yellow-400 outline-none" required />
          
          <button type="submit" className="w-full bg-toraja-brown text-white py-4 rounded-2xl font-black text-lg hover:bg-opacity-90 transition mt-4">
            DAFTAR SEKARANG
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;