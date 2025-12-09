import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { activityService } from '../../../utils/activityService';
import Swal from 'sweetalert2';

const MyActivities = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // 1. Buscamos si hay un ID en la URL
    const isEditing = Boolean(id); // Si hay ID, estamos editando. Si no, creando.

    const [isLoading, setIsLoading] = useState(false);

    // Estado del formulario
    const [formData, setFormData] = useState({
        titulo: '',
        categoria: 'aventura',
        dificultad: 'facil',
        duracion: '',
        precio: '',
        img: '',
        descripcion: '',
        itinerario: '',
        incluye: '',
        noIncluye: ''
    });

    // 2. EFECTO: CARGAR DATOS SI ESTAMOS EDITANDO
    useEffect(() => {
        if (isEditing) {
            const activityToEdit = activityService.getById(id);

            if (activityToEdit) {
                // Llenamos el formulario con los datos existentes
                setFormData({
                    ...activityToEdit,
                    // Convertimos los arrays de vuelta a texto para que se vean bien en los textarea (un item por línea)
                    itinerario: Array.isArray(activityToEdit.itinerario) ? activityToEdit.itinerario.join('\n') : activityToEdit.itinerario,
                    incluye: Array.isArray(activityToEdit.incluye) ? activityToEdit.incluye.join('\n') : activityToEdit.incluye,
                    noIncluye: Array.isArray(activityToEdit.noIncluye) ? activityToEdit.noIncluye.join('\n') : activityToEdit.noIncluye,
                });
            } else {
                alert("La actividad no existe.");
                navigate('/administar-actividades');
            }
        }
    }, [id, isEditing, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // --- VINCULACIÓN CON EL GUÍA ---
        // 1. Obtener al usuario actual del localStorage
        const currentUser = JSON.parse(localStorage.getItem('user_info'));

        // 2. Preparar la info del guía para pegarla en la actividad
        // Si el usuario no tiene foto o especialidad, usamos valores por defecto
        const guiaInfo = {
            nombre: currentUser ? currentUser.nombre : "Guía Anónimo",
            foto: currentUser && currentUser.foto ? currentUser.foto : "https://via.placeholder.com/150",
            especialidad: currentUser && currentUser.especialidad ? currentUser.especialidad : "Experto Local",
            rating: 5.0, // Rating inicial para nuevos guías
            userId: currentUser ? currentUser.id : null, // ID para relacionar en el futuro
            certificacion: currentUser && currentUser.titulo ? currentUser.titulo : "Guía Certificado"
        };

        // 3. Procesar los datos del formulario
        const processedData = {
            ...formData,
            precio: Number(formData.precio),
            // Convertir el texto de las áreas (separado por enter) a arreglos reales
            itinerario: formData.itinerario.toString().split('\n').filter(line => line.trim() !== ''),
            incluye: formData.incluye.toString().split('\n').filter(line => line.trim() !== ''),
            noIncluye: formData.noIncluye.toString().split('\n').filter(line => line.trim() !== ''),

            // 4. Agregar el objeto del guía a la actividad
            guia: guiaInfo
        };

        // Simulamos guardado
        setTimeout(() => {
            if (isEditing) {
                // 🔶 ACTUALIZAR ACTIVIDAD
                const success = activityService.update(id, processedData);

                if (success) {
                    Swal.fire({
                        icon: "success",
                        title: "Actividad actualizada",
                        text: "Los cambios fueron guardados correctamente.",
                        confirmButtonColor: "#3085d6"
                    }).then(() => {
                        navigate('/administar-actividades');
                    });
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Error al actualizar",
                        text: "Ocurrió un problema guardando los cambios.",
                        confirmButtonColor: "#d33"
                    });
                }

            } else {
                // 🟢 CREAR NUEVA ACTIVIDAD
                activityService.add(processedData);

                Swal.fire({
                    title: "¡Guardado con éxito!",
                    text: "Tu nueva actividad se ha publicado.",
                    icon: "success",
                    confirmButtonColor: "#28a745"
                }).then(() => {
                    navigate('/administar-actividades');
                });
            }

            setIsLoading(false);
        }, 800);
    };


    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">

                    {/* Encabezado dinámico */}
                    <div className={`${isEditing ? 'bg-orange-500' : 'bg-green-600'} px-8 py-6 text-white flex justify-between items-center`}>
                        <div>
                            <h1 className="text-2xl font-bold">
                                {isEditing ? '✏️ Editar Actividad' : '➕ Publicar Nueva Actividad'}
                            </h1>
                            <p className="text-white opacity-90 text-sm mt-1">
                                {isEditing ? 'Modifica los detalles de tu tour.' : 'Completa la información para que los turistas reserven.'}
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/administar-actividades')}
                            className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition backdrop-blur-sm"
                            type="button"
                        >
                            Cancelar
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                                <input
                                    type="text" name="titulo" required
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50 focus:bg-white"
                                    value={formData.titulo} onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                                <select name="categoria" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-white" value={formData.categoria} onChange={handleChange}>
                                    <option value="aventura">Aventura</option>
                                    <option value="gastronomia">Gastronomía</option>
                                    <option value="cultura">Cultura</option>
                                    <option value="artesanal">Artesanal</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Dificultad</label>
                                <select name="dificultad" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-white" value={formData.dificultad} onChange={handleChange}>
                                    <option value="facil">Fácil</option>
                                    <option value="media">Media</option>
                                    <option value="dificil">Difícil</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Duración (Ej: 4 horas)</label>
                                <input type="text" name="duracion" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.duracion} onChange={handleChange} />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Precio (MXN)</label>
                                <input type="number" name="precio" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.precio} onChange={handleChange} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">URL Imagen</label>
                            <input type="url" name="img" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.img} onChange={handleChange} />
                            {formData.img && (
                                <img src={formData.img} alt="Vista previa" className="mt-3 w-32 h-20 object-cover rounded-lg shadow-sm border border-gray-200" />
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                            <textarea name="descripcion" required rows="3" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={formData.descripcion} onChange={handleChange}></textarea>
                        </div>

                        <div className="space-y-4 border-t border-gray-100 pt-4">
                            <h3 className="font-semibold text-gray-800">Detalles del Tour</h3>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Itinerario (1 punto por línea)</label>
                                <textarea name="itinerario" rows="4" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-blue-50/30" value={formData.itinerario} onChange={handleChange}></textarea>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-green-600 uppercase mb-1">Incluye (1 por línea)</label>
                                    <textarea name="incluye" rows="4" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-green-50/30 border-green-100" value={formData.incluye} onChange={handleChange}></textarea>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-red-600 uppercase mb-1">No Incluye (1 por línea)</label>
                                    <textarea name="noIncluye" rows="4" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none bg-red-50/30 border-red-100" value={formData.noIncluye} onChange={handleChange}></textarea>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-200">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full py-3 px-6 rounded-xl font-bold text-white text-lg shadow-lg transition transform hover:scale-105 flex items-center justify-center gap-2
                  ${isLoading
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : (isEditing ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-600 hover:bg-green-700')
                                    }`
                                }
                            >
                                {isLoading ? (
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isEditing ? "M5 13l4 4L19 7" : "M12 4v16m8-8H4"} />
                                    </svg>
                                )}

                                {isLoading ? 'Guardando...' : 'Guardar'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default MyActivities;