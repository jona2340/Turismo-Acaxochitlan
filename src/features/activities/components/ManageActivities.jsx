import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { activityService } from '../../../utils/activityService';

const ManageActivities = () => {
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Cargar actividades al entrar
    useEffect(() => {
        loadActivities();
    }, []);

    const loadActivities = () => {
        const data = activityService.getAll();
        setActivities(data);
        setIsLoading(false);
    };

    // Función para eliminar
    const handleDelete = (id) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta actividad? Esta acción no se puede deshacer.')) {
            activityService.remove(id);
            loadActivities(); // Recargar la lista
            alert('Actividad eliminada correctamente.');
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen font-sans flex flex-col">
            <Navbar />

            <main className="container mx-auto px-4 py-12 flex-grow">

                {/* ENCABEZADO DEL DASHBOARD */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Gestionar Mis Actividades</h1>
                        <p className="text-gray-600 text-sm mt-1">Administra tus tours publicados, edita detalles o elimina ofertas.</p>
                    </div>

                    {/* BOTÓN AGREGAR (Lleva al formulario) */}
                    <Link
                        to="/mis-actividades/"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition transform hover:scale-105 flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                        Nueva Actividad
                    </Link>
                </div>

                {/* LISTA DE ACTIVIDADES */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">

                    {activities.length === 0 ? (
                        <div className="p-12 text-center text-gray-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                            <p className="text-lg">Aún no has publicado actividades.</p>
                            <p className="text-sm">¡Comienza creando tu primer tour!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                                        <th className="p-4">Imagen</th>
                                        <th className="p-4">Título</th>
                                        <th className="p-4">Precio</th>
                                        <th className="p-4">Categoría</th>
                                        <th className="p-4 text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {activities.map((act) => (
                                        <tr key={act.id} className="hover:bg-gray-50 transition">
                                            <td className="p-4">
                                                <img src={act.img} alt={act.titulo} className="w-16 h-16 object-cover rounded-lg shadow-sm" />
                                            </td>
                                            <td className="p-4 font-bold text-gray-800">
                                                {act.titulo}
                                                <div className="md:hidden text-xs font-normal text-gray-500 mt-1">${act.precio} MXN</div>
                                            </td>
                                            <td className="p-4 text-green-700 font-bold hidden md:table-cell">
                                                ${act.precio}
                                            </td>
                                            <td className="p-4 hidden sm:table-cell">
                                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs uppercase font-bold border border-gray-200">
                                                    {act.categoria}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right space-x-2">
                                                {/* Botón EDITAR */}
                                                <Link
                                                    to={`/mis-actividades/${act.id}`}
                                                    className="inline-block p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                    title="Editar"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                </Link>

                                                {/* Botón ELIMINAR */}
                                                <button
                                                    onClick={() => handleDelete(act.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                                    title="Eliminar"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default ManageActivities;