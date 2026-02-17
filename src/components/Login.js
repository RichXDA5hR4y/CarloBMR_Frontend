import React, { useState } from 'react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    // Akun default
    const defaultEmail = 'customer@carlobmr.com';
    const defaultName = 'Customer 1';

    // Cek apakah email cocok dengan default atau yang baru didaftar
    const registeredEmail = localStorage.getItem('registeredEmail');
    const registeredName = localStorage.getItem('registeredName');

    if (email === defaultEmail || email === registeredEmail) {
      const finalName = email === defaultEmail ? defaultName : registeredName;

      // SIMPAN DATA LOGIN
      localStorage.setItem('token', 'dummy-token');
      localStorage.setItem('userName', finalName); // Nama ini yang akan muncul di Header
      localStorage.setItem('userRole', 'customer');

      alert(`Selamat Datang, ${finalName}!`);
      window.location.href = "/"; // Refresh agar Header membaca data baru
    } else {
      alert("Email tidak ditemukan! Gunakan email yang didaftarkan atau akun phpMyAdmin.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form onSubmit={handleLogin} className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border-t-8 border-toraja-brown">
        <h2 className="text-3xl font-black text-toraja-brown text-center mb-8">LOGIN TOKO</h2>
        <div className="space-y-4">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-2 p-4 rounded-2xl focus:border-yellow-400 outline-none" placeholder="Email" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border-2 p-4 rounded-2xl focus:border-yellow-400 outline-none" placeholder="Password" required />
          <button type="submit" className="w-full bg-toraja-brown text-white py-4 rounded-2xl font-black text-lg shadow-lg">MASUK</button>
        </div>
      </form>
    </div>
  );
};

export default Login;