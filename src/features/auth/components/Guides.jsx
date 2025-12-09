import { useState, useMemo, useEffect } from 'react';
import { Link, } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { authService } from '../../../utils/authService';

const Guides = () => {
    const [guidesData, setGuidesData] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSpecialties, setSelectedSpecialties] = useState([]);
    const [selectedLanguages, setSelectedLanguages] = useState([]);

    // Cargar guías registrados al entrar
    useEffect(() => {
        const realGuides = authService.getAllGuides();
        setGuidesData(realGuides);
    }, []);

    const filteredGuides = useMemo(() => {
        return guidesData.filter(guia => {
            // Búsqueda por nombre
            if (searchTerm && !guia.nombre.toLowerCase().includes(searchTerm.toLowerCase())) return false;

            // Filtro especialidad
            if (selectedSpecialties.length > 0 && !selectedSpecialties.includes(guia.especialidad)) return false;

            // Filtro idioma
            if (selectedLanguages.length > 0 && !selectedLanguages.includes(guia.idioma)) return false;

            return true;
        });
    }, [searchTerm, selectedSpecialties, selectedLanguages, guidesData]);

    const toggleFilter = (value, state, setState) => {
        state.includes(value) ? setState(state.filter(i => i !== value)) : setState([...state, value]);
    };

    return (
        <div className="bg-gray-50 font-sans antialiased min-h-screen flex flex-col">
            <Navbar />
            <header className="bg-green-700 text-white pt-20 pb-16 shadow-lg">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl lg:text-5xl font-extrabold mb-3">Guías Locales Certificados</h1>
                    <p className="text-lg text-green-200">Expertos locales listos para tu aventura.</p>
                    <div className="mt-8 bg-white rounded-xl shadow-xl p-4 flex items-center max-w-3xl text-gray-800">
                        <input type="search" placeholder="Buscar por nombre..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full px-4 py-3 rounded-lg focus:outline-none" />
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12 lg:flex lg:space-x-8 flex-grow">
                <aside className="lg:w-1/4 mb-10 lg:mb-0">
                    <div className="bg-white p-6 rounded-xl shadow-xl sticky top-24 border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-800">Filtrar</h3>
                            <button onClick={() => { setSearchTerm(""); setSelectedSpecialties([]); setSelectedLanguages([]); }} className="text-xs text-green-600 hover:underline">Limpiar</button>
                        </div>

                        <div className="mb-6">
                            <h4 className="font-semibold text-gray-700 mb-3">Especialidad</h4>
                            {['aventura', 'cultura', 'naturaleza', 'gastronomia'].map(esp => (
                                <label key={esp} className="flex items-center mb-2 cursor-pointer hover:text-green-600 capitalize">
                                    <input type="checkbox" checked={selectedSpecialties.includes(esp)} onChange={() => toggleFilter(esp, selectedSpecialties, setSelectedSpecialties)} className="mr-2 text-green-600 rounded" /> {esp}
                                </label>
                            ))}
                        </div>

                        <div className="mb-6">
                            <h4 className="font-semibold text-gray-700 mb-3">Idiomas</h4>
                            {['espanol', 'ingles', 'frances', 'otomi'].map(idioma => (
                                <label key={idioma} className="flex items-center mb-2 cursor-pointer hover:text-green-600 capitalize">
                                    <input type="checkbox" checked={selectedLanguages.includes(idioma)} onChange={() => toggleFilter(idioma, selectedLanguages, setSelectedLanguages)} className="mr-2 text-green-600 rounded" /> {idioma}
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                <section className="lg:w-3/4">
                    <h2 className="text-3xl font-bold mb-6 text-gray-800">Guías Disponibles ({filteredGuides.length})</h2>
                    <div className="space-y-8">
                        {filteredGuides.length > 0 ? (
                            filteredGuides.map(guia => (
                                <div key={guia.id} className="bg-white shadow-xl rounded-xl p-6 flex flex-col md:flex-row gap-6 transition hover:shadow-2xl border border-gray-50">
                                    <div className="flex-shrink-0 flex justify-center md:block">
                                        <img src={guia.foto || "https://via.placeholder.com/150"} alt={guia.nombre} className="w-32 h-32 rounded-full object-cover border-4 border-green-500 shadow-sm" />
                                    </div>
                                    <div className="flex-grow text-center md:text-left">
                                        <h3 className="text-2xl font-bold text-gray-900">{guia.nombre}</h3>
                                        <p className="italic text-gray-600 mb-3 font-medium">{guia.titulo}</p>
                                        <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                                            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded capitalize">{guia.especialidad}</span>
                                            <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-2.5 py-0.5 rounded capitalize border border-gray-200">{guia.idioma}</span>
                                        </div>
                                        <p className="text-gray-700 text-sm line-clamp-3">{guia.descripcion}</p>
                                    </div>
                                    <div className="flex items-center justify-center">
                                        <Link
                                            to={`/guia/${guia.id}`}
                                            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-semibold whitespace-nowrap shadow-md"
                                        >
                                            Ver Perfil
                                        </Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500 text-lg">No encontramos guías registrados aún.</p>
                                <p className="text-sm text-gray-400">¡Sé el primero en registrarte!</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Guides;