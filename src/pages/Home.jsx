import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Home = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    // --- MANEJADOR DE BÚSQUEDA ---
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/resultados?q=${searchTerm}`);
        }
    };

    // --- DATOS SIMULADOS ---
    const eventos = [
        {
            id: 1,
            titulo: "Festival de la Manzana",
            fecha: "Viernes, 15 de Noviembre",
            lugar: "Plazoleta Central",
            categoria: "GASTRONOMÍA",
            color: "red",
            img: "https://hidalgo.travel/wp-content/uploads/2025/07/la-casa-de-te.webp"
        },
        {
            id: 2,
            titulo: "Ruta del Pulque",
            fecha: "Sábado, 16 de Noviembre",
            lugar: "Rancho El Magüey",
            categoria: "CULTURA",
            color: "indigo",
            img: "https://hidalgo.travel/wp-content/uploads/2025/08/ruta20.jpg"
        },
        {
            id: 3,
            titulo: "Concurso de Globos",
            fecha: "Domingo, 17 de Noviembre",
            lugar: "Presa de Santa Ana",
            categoria: "ENTRETENIMIENTO",
            color: "yellow",
            img: "https://hidalgo.travel/wp-content/uploads/2025/06/OBSERVATORIO-ASTRONOMICO-EL-PATHECITO.jpeg"
        }
    ];

    const actividades = [
        {
            id: 1,
            titulo: "Senderismo a Cascadas",
            estrellas: 4.5,
            precio: "250.00",
            img: "https://hidalgo.travel/wp-content/uploads/2025/06/casacadametzquititlan.jpg"
        },
        {
            id: 2,
            titulo: "Paseo en Lancha",
            estrellas: 5.0,
            precio: "150.00",
            img: "https://hidalgo.travel/wp-content/uploads/2025/07/presa-cedral.jpg"
        },
        {
            id: 4,
            titulo: "Tour Gastronómico",
            estrellas: 5.0,
            precio: "500.00",
            img: "https://hidalgo.travel/wp-content/uploads/2025/08/Restaurante-Bar-El-Mero-Mero.jpg"
        },
        {
            id: 3,
            titulo: "Taller de Bordado",
            estrellas: 4.8,
            precio: "300.00",
            img: "https://hidalgo.travel/wp-content/uploads/2025/07/alfarero1.jpg"
        }
    ];

    const blogPosts = [
        {
            id: "miradores",
            titulo: "Los 5 mejores miradores",
            desc: "Descubre vistas increíbles que no te puedes perder...",
            img: "https://hidalgo.travel/wp-content/uploads/2025/08/el-canon-del-infiernillo.jpg"
        },
        {
            id: "pan",
            titulo: "Historia del pan de Acaxochitlán",
            desc: "Un viaje por el sabor y la tradición de la panadería...",
            img: "https://hidalgo.travel/wp-content/uploads/2025/07/cuelga-acaxochitlan.jpg"
        },
        {
            id: "campamento",
            titulo: "Guía de campamento seguro",
            desc: "Todo lo que necesitas saber para acampar...",
            img: "https://hidalgo.travel/wp-content/uploads/2025/06/Agua-Morada-v4.jpg"
        }
    ];

    return (
        <div className="font-sans antialiased bg-gray-50">
            <Navbar />

            {/* HERO SECTION */}
            <header className="min-h-[70vh] bg-gray-700 text-white relative flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://hidalgo.travel/wp-content/uploads/2025/07/ACAXOCHITLAN-scaled-1.jpg')" }}
                >
                    <div className="absolute inset-0 bg-black opacity-40"></div>
                </div>

                <div className="relative z-10 text-center p-4 md:p-8 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
                        Descubre Acaxochitlán: Aventura y Tradición
                    </h1>
                    <p className="text-lg md:text-xl font-light mb-8 text-gray-100">
                        Tu portal oficial para explorar el Corazón Verde de Hidalgo. Encuentra cascadas, talleres y cultura local.
                    </p>

                    <div className="w-full max-w-2xl mx-auto">
                        <form onSubmit={handleSearch} className="flex items-center bg-white rounded-xl shadow-2xl p-2">
                            <input
                                type="search"
                                name="q"
                                placeholder="Buscar actividades, eventos..."
                                className="w-full text-gray-800 px-4 py-3 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button type="submit" className="bg-green-600 text-white p-3 rounded-xl ml-2 hover:bg-green-700 transition duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            <main>
                {/* SECCIÓN ICONOS MAPA */}
                <section id="mapa" className="py-16 bg-white shadow-inner">
                    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        {[
                            { title: "Mapa Interactivo", desc: "Localiza atracciones.", icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", link: "/mapa" },
                            { title: "Explora Rutas", desc: "Senderismo y cultura.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10", link: "/actividades" },
                            { title: "Contrata un Guía", desc: "Expertos locales.", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197", link: "/guias" }
                        ].map((item, idx) => (
                            <Link key={idx} to={item.link} className="block p-8 bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-2xl hover:border-green-300 hover:-translate-y-1 transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-14 w-14 mx-auto text-green-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                                </svg>
                                <h3 className="text-2xl font-bold text-gray-800 mb-1">{item.title}</h3>
                                <p className="text-gray-500">{item.desc}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* EVENTOS */}
                <section id="eventos" className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-4">Próximos Eventos</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                            {eventos.map((evento) => (
                                <div key={evento.id} className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100">
                                    <img src={evento.img} alt={evento.titulo} className="w-full h-56 object-cover" loading="lazy" />
                                    <div className="p-6">
                                        <span className={`inline-block bg-${evento.color}-100 text-${evento.color}-700 text-xs font-semibold px-3 py-1 rounded-full mb-3`}>
                                            {evento.categoria}
                                        </span>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">{evento.titulo}</h3>
                                        <p className="text-gray-600 text-sm mb-4">**{evento.fecha}** | {evento.lugar}</p>
                                        <Link to="/eventos" className="text-green-600 font-semibold hover:text-green-800 transition duration-200 flex items-center">
                                            Ver Detalles →
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* --- BOTÓN AGREGADO: VER CALENDARIO --- */}
                        <div className="text-center mt-12">
                            <Link to="/eventos" className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold shadow-md hover:bg-green-700 transition duration-300 transform hover:scale-105 inline-flex items-center">
                                Ver Calendario Completo
                            </Link>
                        </div>

                    </div>
                </section>

                {/* ACTIVIDADES */}
                <section id="actividades" className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-4">Tours y Actividades</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                            {actividades.map((act) => (
                                <Link key={act.id} to={`/actividad/${act.id}`} className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl hover:ring-2 hover:ring-green-400 transition-all duration-300">
                                    <img src={act.img} alt={act.titulo} className="w-full h-56 object-cover" loading="lazy" />
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{act.titulo}</h3>
                                        <div className="flex items-center mb-3">
                                            <span className="text-yellow-500 font-bold mr-1">{act.estrellas}</span>
                                            <span className="text-yellow-500">★★★★★</span>
                                        </div>
                                        <p className="text-xl font-extrabold text-green-700">desde ${act.precio} MXN</p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* --- BOTÓN AGREGADO: VER TODAS LAS ACTIVIDADES --- */}
                        <div className="text-center mt-12">
                            <Link to="/actividades" className="text-green-600 border border-green-600 px-8 py-3 rounded-lg font-bold hover:bg-green-600 hover:text-white transition duration-300 transform hover:scale-105 inline-flex items-center">
                                Ver todas las Actividades
                            </Link>
                        </div>

                    </div>
                </section>

                {/* BLOG */}
                <section id="blog" className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-4">Inspiración para tu Viaje</h2>
                        <p className="text-center text-lg text-gray-600 mb-12">Consejos, guías y la cultura de Acaxochitlán en nuestro blog.</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {blogPosts.map((post) => (
                                <Link
                                    key={post.id}
                                    to="/blog"
                                    className="bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:ring-2 hover:ring-gray-300 group"
                                >
                                    <div className="overflow-hidden h-48">
                                        <img
                                            src={post.img}
                                            alt={post.titulo}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">{post.titulo}</h3>
                                        <p className="text-gray-600 text-sm mb-4">{post.desc}</p>
                                        <span className="text-sm text-green-600 font-semibold group-hover:underline">
                                            Leer más →
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default Home;