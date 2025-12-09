import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { authService } from '../../../utils/authService';
import { activityService } from '../../../utils/activityService';

const GuideProfile = () => {
    const { id } = useParams(); // ID del guía
    const [guide, setGuide] = useState(null);
    const [guideActivities, setGuideActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // 1. Obtener datos del guía
        const foundGuide = authService.getUserById(id);

        if (foundGuide) {
            setGuide(foundGuide);

            // 2. Obtener actividades creadas por este guía
            const allActivities = activityService.getAll();
            const activitiesByGuide = allActivities.filter(act =>
                // Verificamos si la actividad tiene el objeto 'guia' y coincide el ID
                act.guia && act.guia.userId && act.guia.userId.toString() === id.toString()
            );
            setGuideActivities(activitiesByGuide);
        }

        setIsLoading(false);
        window.scrollTo(0, 0);
    }, [id]);

    if (isLoading) return <div className="text-center py-20">Cargando perfil...</div>;

    if (!guide) return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <div className="flex-grow flex items-center justify-center">
                <div className="text-center text-gray-500">
                    <h2 className="text-2xl font-bold mb-2">Guía no encontrado</h2>
                    <Link to="/guias" className="text-green-600 hover:underline">Volver a la lista</Link>
                </div>
            </div>
            <Footer />
        </div>
    );

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-12">

                {/* TARJETA DEL GUÍA */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
                    <div className="h-48 bg-gradient-to-r from-green-600 to-blue-600"></div>
                    <div className="px-8 pb-8">
                        <div className="relative flex justify-between items-end -mt-16 mb-6">
                            <img
                                src={guide.foto || "https://via.placeholder.com/150"}
                                alt={guide.nombre}
                                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover bg-white"
                            />
                            <div className="hidden md:block">
                                <button className="bg-green-600 text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-green-700 transition">
                                    Contactar
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row justify-between gap-6">
                            <div>
                                <h1 className="text-3xl font-extrabold text-gray-900">{guide.nombre}</h1>
                                <p className="text-lg text-green-600 font-medium">{guide.titulo || "Guía Local"}</p>

                                <div className="flex flex-wrap gap-2 mt-3">
                                    <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full uppercase font-bold">{guide.especialidad || "General"}</span>
                                    <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full uppercase font-bold border">{guide.idioma || "Español"}</span>
                                </div>
                            </div>

                            <div className="md:w-1/2">
                                <h3 className="font-bold text-gray-800 mb-2">Sobre mí</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {guide.descripcion || "Este guía aún no ha agregado una descripción, pero está listo para mostrarte lo mejor de Acaxochitlán."}
                                </p>
                            </div>
                        </div>

                        {/* Botón contacto móvil */}
                        <div className="mt-6 md:hidden">
                            <button className="w-full bg-green-600 text-white px-6 py-3 rounded-xl font-bold shadow-md hover:bg-green-700 transition">
                                Contactar
                            </button>
                        </div>
                    </div>
                </div>

                {/* ACTIVIDADES DEL GUÍA */}
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-l-4 border-green-500 pl-4">
                    Actividades organizadas por {guide.nombre.split(" ")[0]}
                </h2>

                {guideActivities.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {guideActivities.map(act => (
                            <Link key={act.id} to={`/actividad/${act.id}`} className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group border border-gray-100">
                                <div className="h-48 overflow-hidden">
                                    <img src={act.img} alt={act.titulo} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                </div>
                                <div className="p-5">
                                    <span className="text-xs font-bold text-green-600 uppercase tracking-wide">{act.categoria}</span>
                                    <h3 className="text-xl font-bold text-gray-900 mt-1 mb-2 group-hover:text-green-700 transition">{act.titulo}</h3>
                                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                                        <span className="font-bold text-gray-800">${act.precio} MXN</span>
                                        <span className="text-sm text-green-600 font-semibold">Ver detalle →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl p-8 text-center border border-dashed border-gray-300">
                        <p className="text-gray-500">Este guía aún no tiene actividades activas.</p>
                    </div>
                )}

            </main>
            <Footer />
        </div>
    );
};

export default GuideProfile;