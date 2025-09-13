'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token);
      alert(`Bienvenido ${data.role}`);
      router.push("/");
    } else {
      alert(data.error);
    }
  } catch (err) {
    console.error(err);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-teal-100 to-green-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-gradient-to-br from-blue-200 to-blue-300 p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
        <h1 className="text-2xl font-bold text-blue-900 mb-2 text-center">Iniciar sesión</h1>
        <p className="text-sm text-blue-700 mb-6 text-center">Ingresa tus datos</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-blue-400 bg-white/80 text-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="tu@correo.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-blue-400 bg-white/80 text-blue-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Contraseña"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-gradient-to-br from-blue-300 to-blue-400 text-blue-900 font-semibold rounded-lg hover:shadow-lg transition"
          >
            Entrar
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-blue-900">
          ¿No tienes cuenta?{' '}
          <a href="/register" className="text-blue-700 hover:underline">
            Regístrate
          </a>
        </div>
      </div>
    </div>
  );
}
