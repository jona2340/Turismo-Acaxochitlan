import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { blogService } from '../../../utils/blogService';

const Blog = () => {
    const [posts, setPosts] = useState([]);

    // 1. CARGAR DATOS DEL SERVICIO AL INICIAR
    useEffect(() => {
        const allPosts = blogService.getAll();
        setPosts(allPosts);
    }, []);

    // 2. SEPARAR EL MÁS NUEVO (DESTACADO) DEL RESTO
    // Si hay posts, el primero (index 0) es el destacado, los demás (slice 1) son recientes
    const featuredPost = posts.length > 0 ? posts[0] : null;
    const recentPosts = posts.length > 1 ? posts.slice(1) : [];

    // 3. DATOS ESTÁTICOS PARA EL SIDEBAR
    const categories = [
        { name: "Aventura", count: 8 },
        { name: "Gastronomía", count: 5 },
        { name: "Cultura y Tradición", count: 12 },
        { name: "Hospedaje", count: 3 }
    ];

    const mostRead = [
        { title: "Los miradores secretos de la Presa", tag: "#Naturaleza" },
        { title: "¿Cómo elegir el mejor guía certificado?", tag: "#Guías" }
    ];

    // Helper para colores de etiquetas
    const getCatColor = (cat) => {
        if (!cat) return 'text-blue-600';
        const c = cat.toLowerCase();
        if (c.includes('aventura')) return 'text-green-600';
        if (c.includes('gastronomía')) return 'text-yellow-600';
        if (c.includes('cultura')) return 'text-purple-600';
        return 'text-blue-600';
    };

    return (
        <div className="bg-gray-50 font-sans antialiased min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow">
                {/* HEADER */}
                <header className="bg-green-700 text-white pt-16 pb-10 shadow-inner">
                    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-end gap-4">
                        <div>
                            <h1 className="text-4xl lg:text-5xl font-extrabold mb-2">Historias y Guías</h1>
                            <p className="text-lg text-blue-200">
                                Tu fuente de información para planificar la mejor aventura en Acaxochitlán.
                            </p>
                        </div>
                    </div>
                </header>

                <section className="container mx-auto px-4 py-12 lg:flex lg:space-x-8">

                    {/* COLUMNA PRINCIPAL */}
                    <div className="lg:w-3/4">

                        {/* --- ARTÍCULO DESTACADO (El más reciente) --- */}
                        {featuredPost ? (
                            <div className="bg-white rounded-xl shadow-2xl mb-10 overflow-hidden transform transition duration-500 hover:scale-[1.005] group">
                                <Link to={`/blog/${featuredPost.id}`} className="block">
                                    <img
                                        src={featuredPost.img}
                                        alt={featuredPost.titulo}
                                        className="w-full h-80 object-cover transition duration-700 group-hover:opacity-95"
                                    />
                                </Link>
                                <div className="p-6 md:p-8">
                                    <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase mb-3 inline-block">
                                        NUEVO
                                    </span>
                                    <Link to={`/blog/${featuredPost.id}`}>
                                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3 leading-tight hover:text-green-700 transition">
                                            {featuredPost.titulo}
                                        </h2>
                                    </Link>
                                    <p className="text-gray-700 mb-4 line-clamp-3">
                                        {/* Usamos el contenido como extracto, quitando HTML para que se vea texto limpio */}
                                        {featuredPost.contenido?.replace(/<[^>]*>?/gm, '').substring(0, 200) + '...'}
                                    </p>
                                    <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                        <span className="text-sm text-gray-500 flex items-center">
                                            {/* Foto pequeña del autor */}
                                            {featuredPost.autor?.foto && (
                                                <img src={featuredPost.autor.foto} alt="autor" className="w-6 h-6 rounded-full mr-2 object-cover" />
                                            )}
                                            {featuredPost.fecha} • Por {featuredPost.autor?.nombre || "Anónimo"}
                                        </span>
                                        <Link to={`/blog/${featuredPost.id}`} className="text-green-600 font-bold hover:underline">
                                            Leer artículo completo →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="p-10 text-center text-gray-500 bg-white rounded-xl shadow-sm border border-gray-100">
                                <p className="mb-4 text-lg">Aún no hay historias publicadas.</p>
                                <Link to="/escribir-blog" className="text-green-600 font-bold hover:underline">
                                    ¡Sé el primero en escribir una!
                                </Link>
                            </div>
                        )}

                        <h3 className="text-3xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">Artículos Recientes</h3>

                        {/* --- GRID DE ARTÍCULOS RECIENTES --- */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {recentPosts.map((post) => (
                                <Link
                                    key={post.id}
                                    to={`/blog/${post.id}`} // Enlace directo al detalle
                                    className="block bg-white rounded-xl shadow-lg overflow-hidden transition duration-300 hover:shadow-xl group"
                                >
                                    <div className="overflow-hidden h-48">
                                        <img
                                            src={post.img}
                                            alt={post.titulo}
                                            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <span className={`text-xs font-semibold uppercase ${getCatColor(post.categoria)}`}>
                                            {post.categoria}
                                        </span>
                                        <h4 className="text-xl font-bold text-gray-900 mt-1 mb-2 group-hover:text-green-700 transition line-clamp-2">
                                            {post.titulo}
                                        </h4>
                                        <p className="text-gray-600 text-sm line-clamp-3">
                                            {post.contenido?.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...'}
                                        </p>
                                        <div className="mt-4 flex items-center text-xs text-gray-400 font-medium">
                                            {post.autor?.foto && <img src={post.autor.foto} alt="autor" className="w-5 h-5 rounded-full mr-2 object-cover" />}
                                            <span>{post.fecha}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* SIDEBAR (Derecha) */}
                    <aside className="lg:w-1/4 mt-12 lg:mt-0">
                        <div className="bg-white p-6 rounded-xl shadow-xl sticky top-24 border border-gray-100">
                            {/* Buscador */}
                            <div className="mb-8 pb-6 border-b border-gray-100">
                                <h4 className="font-bold text-gray-800 mb-3">Buscar Artículos</h4>
                                <div className="flex">
                                    <input type="search" placeholder="Escribe aquí..." className="w-full border-gray-300 rounded-l-lg p-2 text-sm focus:border-green-500 focus:ring-green-500 outline-none border" />
                                    <button className="bg-green-600 text-white p-2 rounded-r-lg hover:bg-green-700 transition">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Categorías */}
                            <div className="mb-8 pb-6 border-b border-gray-100">
                                <h4 className="font-bold text-gray-800 mb-3">Categorías</h4>
                                <ul className="space-y-2 text-sm">
                                    {categories.map((cat, idx) => (
                                        <li key={idx}>
                                            <button className="w-full text-left text-gray-600 hover:text-green-600 transition flex justify-between group">
                                                <span>{cat.name}</span>
                                                <span className="text-xs font-medium bg-gray-100 group-hover:bg-green-100 group-hover:text-green-700 px-2 py-0.5 rounded-full transition">{cat.count}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Más Leídos */}
                            <div>
                                <h4 className="font-bold text-gray-800 mb-3">Más Leídos</h4>
                                <ul className="space-y-4">
                                    {mostRead.map((item, idx) => (
                                        <li key={idx} className="border-b border-gray-100 pb-2 last:border-0">
                                            <Link to="#" className="text-sm text-gray-700 hover:text-green-600 font-semibold leading-snug block">
                                                {item.title}
                                            </Link>
                                            <span className="block text-xs text-gray-400 mt-1">{item.tag}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>

                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Blog;