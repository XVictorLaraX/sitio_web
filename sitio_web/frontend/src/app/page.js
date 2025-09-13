import Link from 'next/link';


export default function Home() {
return (
<div className="min-h-screen bg-gradient-to-b from-blue-100 via-teal-100 to-green-100 flex flex-col items-center justify-start p-6">
{}
<nav className="w-full flex justify-end space-x-6 p-4">
  <Link
    href="/login"
    className="text-blue-900 bg-gradient-to-br from-blue-200 to-blue-300 px-4 py-2 rounded-lg hover:shadow-lg transition">
    Iniciar Sesion
  </Link>
  <Link
    href="/register"
    className="text-green-900 bg-gradient-to-br from-green-200 to-green-300 px-4 py-2 rounded-lg hover:shadow-lg transition">
    Registrarse
  </Link>
</nav>

<header className="text-center mt-8 mb-12">
<h1 className="text-5xl font-bold text-blue-900 mb-4">Explora el Mundo de los Videojuegos</h1>
<p className="text-lg text-teal-800 max-w-2xl mx-auto">Descubre noticias, reseñas y guías sobre tus videojuegos favoritos. Únete a nuestra comunidad y mantente al día con lo último en gaming.</p>
</header>


<main className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-12">
<div className="bg-gradient-to-br from-blue-200 to-blue-300 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
<h2 className="text-2xl font-semibold mb-2 text-blue-900">Noticias de Videojuegos</h2>
<p className="text-blue-700">Mantente informado con las últimas novedades, lanzamientos y eventos del mundo gamer.</p>
</div>
<div className="bg-gradient-to-br from-teal-200 to-teal-300 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
<h2 className="text-2xl font-semibold mb-2 text-teal-900">Reseñas y Opiniones</h2>
<p className="text-teal-700">Lee análisis detallados de tus juegos favoritos y descubre cuáles valen la pena.</p>
</div>
<div className="bg-gradient-to-br from-green-200 to-green-300 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
<h2 className="text-2xl font-semibold mb-2 text-green-900">Guías y Tutoriales</h2>
<p className="text-green-700">Aprende estrategias, trucos y consejos para mejorar tu experiencia de juego.</p>
</div>
</main>
</div>
);
}
