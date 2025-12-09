import { useState, useMemo, useEffect } from 'react'; // Agrega useEffect
import { Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { activityService } from '../../../utils/activityService'; // <--- IMPORTAR SERVICIO


const Activities = () => {
    // ESTADOS DE FILTROS
    const [maxPrice, setMaxPrice] = useState(1500);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedDifficulty, setSelectedDifficulty] = useState([]);
    const [sortBy, setSortBy] = useState('popular');

    // ESTADO PARA ACTIVIDADES (YA NO SON DATOS FIJOS)
    const [allActivities, setAllActivities] = useState([]);

    // CARGAR DATOS AL INICIAR
    useEffect(() => {
        const data = activityService.getAll();
        setAllActivities(data);
    }, []);

    // --- LÓGICA DE FILTRADO ---
    const filteredActivities = useMemo(() => {
        return allActivities.filter(act => {
            // Filtro Precio
            if (Number(act.precio) > maxPrice) return false;

            // Filtro Categoría
            if (selectedCategories.length > 0 && !selectedCategories.includes(act.categoria)) return false;

            // Filtro Dificultad
            if (selectedDifficulty.length > 0 && !selectedDifficulty.includes(act.dificultad)) return false;

            return true;
        }).sort((a, b) => {
            // Lógica de ordenamiento
            if (sortBy === 'price-asc') return a.precio - b.precio;
            if (sortBy === 'price-desc') return b.precio - a.precio;
            if (sortBy === 'rating') return b.rating - a.rating;
            return 0; // default (popular)
        });
    }, [allActivities, maxPrice, selectedCategories, selectedDifficulty, sortBy]);

    // --- MANEJADORES DE CHECKBOXES ---
    const handleCategoryChange = (e) => {
        const value = e.target.value;
        setSelectedCategories(prev =>
            e.target.checked ? [...prev, value] : prev.filter(c => c !== value)
        );
    };

    const handleDifficultyChange = (e) => {
        const value = e.target.value;
        setSelectedDifficulty(prev =>
            e.target.checked ? [...prev, value] : prev.filter(d => d !== value)
        );
    };

    // --- HELPERS DE COLOR ---
    const getDifficultyColor = (diff) => {
        switch (diff) {
            case 'facil': return 'bg-green-100 text-green-800 border-green-200';
            case 'media': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'dificil': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getCategoryColor = (cat) => {
        switch (cat) {
            case 'aventura': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'cultura': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
            case 'gastronomia': return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'artesanal': return 'bg-purple-100 text-purple-800 border-purple-200';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-gray-50 font-sans antialiased min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow">
                {/* HEADER */}
                <header className="bg-green-700 text-white pt-16 pb-10 shadow-inner">
                    <div className="container mx-auto px-4">
                        <h1 className="text-4xl lg:text-5xl font-extrabold mb-2">
                            Todas las Aventuras
                        </h1>
                        <p className="text-lg text-green-100">
                            Reserva experiencias únicas en Acaxochitlán. ¡Tenemos más de {allActivities.length} tours disponibles!
                        </p>
                    </div>
                </header>

                <section className="container mx-auto px-4 py-12 lg:flex lg:space-x-8">

                    {/* SIDEBAR DE FILTROS */}
                    <aside className="lg:w-1/4 mb-10 lg:mb-0">
                        <div className="bg-white p-6 rounded-xl shadow-xl sticky top-24 border border-gray-100">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Filtrar</h3>

                            {/* Filtro Categoría */}
                            <div className="mb-6 pb-4 border-b border-gray-100">
                                <h4 className="font-semibold text-gray-700 mb-3">Tipo de Tour</h4>
                                {[
                                    { val: 'aventura', label: 'Aventura' },
                                    { val: 'cultura', label: 'Cultura' },
                                    { val: 'gastronomia', label: 'Gastronomía' },
                                    { val: 'artesanal', label: 'Artesanal' }
                                ].map((cat) => (
                                    <label key={cat.val} className="flex items-center text-gray-600 mb-2 cursor-pointer hover:text-green-600">
                                        <input
                                            type="checkbox"
                                            value={cat.val}
                                            onChange={handleCategoryChange}
                                            className="mr-2 text-green-600 focus:ring-green-500 rounded"
                                        />
                                        {cat.label}
                                    </label>
                                ))}
                            </div>

                            {/* Filtro Dificultad */}
                            <div className="mb-6 pb-4 border-b border-gray-100">
                                <h4 className="font-semibold text-gray-700 mb-3">Dificultad</h4>
                                {[
                                    { val: 'facil', label: 'Fácil' },
                                    { val: 'media', label: 'Media' },
                                    { val: 'dificil', label: 'Difícil' }
                                ].map((dif) => (
                                    <label key={dif.val} className="flex items-center text-gray-600 mb-2 cursor-pointer hover:text-green-600">
                                        <input
                                            type="checkbox"
                                            value={dif.val}
                                            onChange={handleDifficultyChange}
                                            className="mr-2 text-green-600 focus:ring-green-500 rounded"
                                        />
                                        {dif.label}
                                    </label>
                                ))}
                            </div>

                            {/* Filtro Precio */}
                            <div className="mb-6 pb-4 border-b border-gray-100">
                                <h4 className="font-semibold text-gray-700 mb-3">Precio Máximo</h4>
                                <input
                                    type="range"
                                    min="0"
                                    max="1500"
                                    value={maxPrice}
                                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                                />
                                <p className="mt-2 text-sm text-center">
                                    Hasta <span className="font-bold text-green-600">${maxPrice} MXN</span>
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* GRID DE RESULTADOS */}
                    <div className="lg:w-3/4">

                        {/* Barra Superior */}
                        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 border-b border-gray-200 pb-4 gap-4">
                            <p className="text-xl font-semibold text-gray-700">
                                Mostrando {filteredActivities.length} resultados
                            </p>
                            <div className="flex items-center space-x-2">
                                <label className="text-gray-600 text-sm">Ordenar:</label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="border-gray-300 rounded-lg p-2 text-sm focus:border-green-500 focus:ring-green-500 outline-none"
                                >
                                    <option value="popular">Populares</option>
                                    <option value="rating">Mejor Valorados</option>
                                    <option value="price-asc">Precio: Bajo a Alto</option>
                                    <option value="price-desc">Precio: Alto a Bajo</option>
                                </select>
                            </div>
                        </div>

                        {/* Lista de Tarjetas */}
                        {filteredActivities.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                                {filteredActivities.map((act) => (
                                    <Link
                                        key={act.id}
                                        to={`/actividad/${act.id}`}
                                        className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full hover:-translate-y-1"
                                    >
                                        {/* Imagen */}
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={act.img}
                                                alt={act.titulo}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                                            />
                                            {/* Badge Dificultad sobre imagen (opcional) */}
                                            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                                                {act.dificultad.toUpperCase()}
                                            </div>
                                        </div>

                                        {/* Contenido */}
                                        <div className="p-5 flex flex-col flex-grow">

                                            <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-green-700 transition-colors">
                                                {act.titulo}
                                            </h3>

                                            {/* Etiquetas */}
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getCategoryColor(act.categoria)} capitalize`}>
                                                    {act.categoria}
                                                </span>

                                                {act.duracion && (
                                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200 flex items-center gap-1">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                        {act.duracion}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Footer Card */}
                                            <div className="mt-auto pt-4 border-t border-gray-100">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center">
                                                        <span className="text-yellow-500 font-bold mr-1">{act.rating || 0}</span>
                                                        <span className="text-yellow-400 text-sm">★</span>

                                                        {/* --- CORRECCIÓN CRÍTICA: Validar array length --- */}
                                                        <span className="text-gray-400 text-xs ml-1">
                                                            ({Array.isArray(act.reviews) ? act.reviews.length : 0})
                                                        </span>

                                                    </div>

                                                    <div className="text-right">
                                                        <p className="text-xs text-gray-500">desde</p>
                                                        <p className="text-lg font-extrabold text-green-700">${act.precio}</p>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            // Estado Vacío
                            <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                                <p className="text-gray-500 text-lg">No encontramos actividades con esos filtros.</p>
                                <button
                                    onClick={() => { setMaxPrice(1500); setSelectedCategories([]); setSelectedDifficulty([]); }}
                                    className="mt-4 text-green-600 font-semibold hover:underline"
                                >
                                    Limpiar filtros
                                </button>
                            </div>
                        )}

                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Activities;