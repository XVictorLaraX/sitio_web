'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (password !== confirmPassword) {
    alert("Las contraseñas no coinciden");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, surname, email, phone, password })
    });

    const data = await res.json();
    if (res.ok) {
      alert("Registro exitoso");
      router.push("/login");
    } else {
      alert(data.error);
    }
  } catch (err) {
    console.error(err);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-teal-100 to-green-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-gradient-to-br from-green-200 to-green-300 p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
        <h1 className="text-3xl font-bold text-green-900 mb-4 text-center">Registrarse</h1>
        <p className="text-sm text-green-700 mb-6 text-center">
          Crea tu cuenta para unirte a nuestra comunidad de videojuegos.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-green-900 mb-1">Nombre</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-green-400 bg-white/80 text-green-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="Tu nombre"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-900 mb-1">Apellido</label>
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              className="w-full px-4 py-2 border border-green-400 bg-white/80 text-green-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="Tu apellido"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-900 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-green-400 bg-white/80 text-green-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="tu@correo.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-900 mb-1">Número de teléfono</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2 border border-green-400 bg-white/80 text-green-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="(55) 1234-5678"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-900 mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-green-400 bg-white/80 text-green-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="Contraseña"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-900 mb-1">Confirmar contraseña</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border border-green-400 bg-white/80 text-green-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="Repite tu contraseña"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-gradient-to-br from-green-300 to-green-400 text-green-900 font-semibold rounded-lg hover:shadow-lg transition"
          >
            Registrarse
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-green-900">
          ¿Ya tienes cuenta?{' '}
          <a href="/login" className="text-green-700 hover:underline">
            Inicia sesión
          </a>
        </div>
      </div>
    </div>
  );
}
