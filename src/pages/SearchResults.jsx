import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const SearchResults = () => {
    const location = useLocation();
    const [results, setResults] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    // 1. BASE DE DATOS UNIFICADA (Actividades + Eventos + Blog + Guías)
    const database = [
        // Actividades
        { id: '1', titulo: 'Senderismo a Cascadas', tipo: 'actividad', categoria: 'Aventura', precio: '$250', img: 'https://hidalgo.travel/wp-content/uploads/2025/06/casacadametzquititlan.jpg', link: '/actividad/1', desc: 'Recorrido guiado por las caídas de agua.' },
        { id: '2', titulo: 'Paseo en Lancha', tipo: 'actividad', categoria: 'Relax', precio: '$150', img: 'https://hidalgo.travel/wp-content/uploads/2025/07/presa-cedral.jpg', link: '/actividad/2', desc: 'Disfruta de la tranquilidad de la presa.' },
        { id: '4', titulo: 'Tour Gastronómico', tipo: 'actividad', categoria: 'Comida', precio: '$500', img: 'https://hidalgo.travel/wp-content/uploads/2025/08/Restaurante-Bar-El-Mero-Mero.jpg', link: '/actividad/4', desc: 'Prueba el mejor pan y queso.' },

        // Eventos
        { id: 'ev1', titulo: 'Feria del Pulque y Barbacoa', tipo: 'evento', categoria: 'Gastronomía', precio: 'Gratis', img: 'https://hidalgo.travel/wp-content/uploads/2025/08/ruta20.jpg', link: '/eventos', desc: 'Degustación de pulques y comida tradicional.' },
        { id: 'ev2', titulo: 'Rally de Bicicletas', tipo: 'evento', categoria: 'Deporte', precio: 'Inscripción', img: 'https://hidalgo.travel/wp-content/uploads/2025/06/Agua-Morada-v4.jpg', link: '/eventos', desc: 'Ruta de 40km en bosque de niebla.' },

        // Blog
        { id: 'bl1', titulo: 'Guía del Festival Fuego Nuevo', tipo: 'blog', categoria: 'Cultura', precio: '-', img: 'https://ca-times.brightspotcdn.com/dims4/default/57254c5/2147483647/strip/false/crop/8640x4860+0+450/resize/1200x675!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F66%2F1a%2F4f6c70012207e92933c73a4f8092%2F748387e0eef94fea8410d8391e69102c', link: '/blog', desc: 'Tradición ancestral en Teyombo.' },
        { id: 'bl2', titulo: 'Tips para Senderismo Seguro', tipo: 'blog', categoria: 'Tips', precio: '-', img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop', link: '/blog', desc: 'Consejos básicos para tu aventura.' }
    ];

    // 2. EFECTO: EJECUTAR BÚSQUEDA CUANDO CAMBIA LA URL
    useEffect(() => {
        // Obtener el parámetro "?q=" de la URL
        const params = new URLSearchParams(location.search);
        const query = params.get('q') || '';
        setSearchTerm(query);

        if (query.trim() === '') {
            setResults([]);
            return;
        }

        // Filtrar la base de datos
        const lowerQuery = query.toLowerCase();
        const filtered = database.filter(item =>
            item.titulo.toLowerCase().includes(lowerQuery) ||
            item.categoria.toLowerCase().includes(lowerQuery) ||
            item.desc.toLowerCase().includes(lowerQuery)
        );

        setResults(filtered);
    }, [location.search]); // Se ejecuta cada vez que cambia la búsqueda

    return (
        <div className="bg-gray-50 font-sans text-gray-800 flex flex-col min-h-screen">
            <Navbar />

            {/* HEADER RESULTADOS */}
            <div className="bg-green-700 text-white py-10 shadow-inner">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-3xl font-bold mb-2">Resultados de tu búsqueda</h1>
                    <p className="text-green-100 text-lg">
                        Mostrando resultados para: <span className="font-bold text-white italic">"{searchTerm}"</span>
                    </p>
                </div>
            </div>

            <main className="flex-grow container mx-auto px-4 py-12">

                {/* GRID DE RESULTADOS */}
                {results.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {results.map((item) => (
                            <Link key={item.id} to={item.link} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 border border-gray-100 flex flex-col group h-full">
                                <div className="h-48 overflow-hidden relative">
                                    <img src={item.img} alt={item.titulo} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500" />
                                    <span className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded uppercase font-bold backdrop-blur-sm">
                                        {item.tipo}
                                    </span>
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <span className="text-xs font-bold text-green-600 uppercase tracking-wide bg-green-50 px-2 py-1 rounded-full w-fit mb-2">
                                        {item.categoria}
                                    </span>
                                    <h2 className="text-xl font-bold text-gray-800 mb-2 leading-tight group-hover:text-green-700 transition">
                                        {item.titulo}
                                    </h2>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {item.desc}
                                    </p>

                                    <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                                        <span className="font-bold text-gray-900">{item.precio}</span>
                                        <span className="text-green-600 text-sm font-semibold flex items-center">
                                            Ver más →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    // ESTADO SIN RESULTADOS
                    <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="text-2xl font-bold text-gray-700 mb-2">No encontramos coincidencias</h3>
                        <p className="text-gray-500 mb-6">Intenta con palabras como "cascadas", "comida", "aventura" o "festival".</p>
                        <Link to="/actividades" className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg">
                            Ver todas las actividades
                        </Link>
                    </div>
                )}

            </main>

            <Footer />
        </div>
    );
};

export default SearchResults;