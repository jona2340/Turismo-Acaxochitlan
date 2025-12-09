import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Navbar';
import { blogService } from '../../../utils/blogService';
import Swal from 'sweetalert2';

const CreateBlog = () => {
    const navigate = useNavigate();
    const { id } = useParams(); // Detectar ID para edición
    const isEditing = Boolean(id);

    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState(null);

    // Estado del formulario
    const [formData, setFormData] = useState({
        titulo: '',
        categoria: 'Aventura',
        img: '',
        contenido: ''
    });

    // 1. CARGAR DATOS AL INICIAR
    useEffect(() => {
        // A. Verificar Sesión
        const storedUser = JSON.parse(localStorage.getItem('user_info'));
        if (!storedUser) {
            Swal.fire({
                icon: 'warning',
                title: 'Acceso Restringido',
                text: 'Debes iniciar sesión para escribir una historia.',
                confirmButtonColor: '#16a34a'
            }).then(() => {
                navigate('/login');
            });
            return;
        }
        setUser(storedUser);

        // B. Cargar datos si es edición
        if (isEditing) {
            const postToEdit = blogService.getById(id);
            if (postToEdit) {
                setFormData({
                    titulo: postToEdit.titulo,
                    categoria: postToEdit.categoria,
                    img: postToEdit.img,
                    contenido: postToEdit.contenido
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Artículo no encontrado.',
                    confirmButtonColor: '#d33'
                }).then(() => {
                    navigate('/administar-blogs');
                });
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

        // 1. Datos del Autor (Usuario Actual)
        const authorData = {
            nombre: user.nombre,
            foto: user.foto || "https://via.placeholder.com/150"
        };

        // 2. Objeto Final
        const postData = {
            ...formData,
            autor: authorData,
            // La fecha se maneja dentro del servicio
        };

        // 3. Guardar con retardo simulado
        setTimeout(() => {
            let title = '';
            let text = '';
            let icon = 'success';

            if (isEditing) {
                // MODO EDICIÓN
                const success = blogService.update(id, postData);
                if (success) {
                    title = '¡Actualizado!';
                    text = 'Historia actualizada correctamente.';
                } else {
                    title = 'Error';
                    text = 'Hubo un problema al actualizar.';
                    icon = 'error';
                }
            } else {
                // MODO CREACIÓN
                blogService.add(postData);
                title = '¡Publicado!';
                text = 'Historia publicada con éxito.';
            }

            // Mostrar Alerta y luego redirigir
            Swal.fire({
                icon: icon,
                title: title,
                text: text,
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                // 4. Redirigir al panel de gestión
                navigate('/administar-blogs');
                setIsLoading(false);
            });

        }, 1000);
    };

    // Evitar renderizado flash si no hay usuario
    if (!user) return null;

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">

                    {/* Encabezado dinámico */}
                    <div className={`${isEditing ? 'bg-orange-500' : 'bg-green-700'} px-8 py-6 text-white flex justify-between items-center`}>
                        <div>
                            <h1 className="text-2xl font-bold">
                                {isEditing ? '✏️ Editar Historia' : '✍️ Escribir Nueva Historia'}
                            </h1>
                            <p className="opacity-90 text-sm mt-1">
                                {isEditing ? 'Modifica los detalles de tu artículo.' : 'Comparte tus experiencias en Acaxochitlán.'}
                            </p>
                        </div>
                        <button
                            onClick={() => navigate('/administar-blogs')}
                            className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition backdrop-blur-sm"
                            type="button"
                        >
                            Cancelar
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">

                        {/* Título */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Título del Blog</label>
                            <input
                                type="text" name="titulo" required
                                placeholder="Ej: Mi experiencia mágica en las cascadas"
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                                value={formData.titulo} onChange={handleChange}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Categoría */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Categoría</label>
                                <select
                                    name="categoria"
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 bg-white outline-none"
                                    value={formData.categoria} onChange={handleChange}
                                >
                                    <option value="Aventura">Aventura</option>
                                    <option value="Gastronomía">Gastronomía</option>
                                    <option value="Cultura y Tradición">Cultura y Tradición</option>
                                    <option value="Hospedaje">Hospedaje</option>
                                </select>
                            </div>

                            {/* Autor (Solo visualización) */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Autor</label>
                                <div className="flex items-center p-2.5 bg-gray-50 rounded-lg border border-gray-200">
                                    {user.foto ? (
                                        <img src={user.foto} alt="Avatar" className="w-6 h-6 rounded-full mr-2 object-cover border border-gray-300" />
                                    ) : (
                                        <div className="w-6 h-6 rounded-full bg-gray-300 mr-2 flex items-center justify-center text-xs font-bold text-gray-600">
                                            {user.nombre.charAt(0)}
                                        </div>
                                    )}
                                    <span className="text-gray-600 font-medium text-sm truncate">{user.nombre}</span>
                                </div>
                            </div>
                        </div>

                        {/* Imagen */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">URL Imagen de Portada</label>
                            <input
                                type="url" name="img" required
                                placeholder="https://..."
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                value={formData.img} onChange={handleChange}
                            />
                            {/* Previsualización */}
                            {formData.img && (
                                <img src={formData.img} alt="Vista previa" className="mt-3 w-full h-32 object-cover rounded-lg border border-gray-200 shadow-sm" />
                            )}
                        </div>

                        {/* Contenido */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Contenido / Historia</label>
                            <textarea
                                name="contenido" required rows="10"
                                placeholder="Escribe aquí tu historia completa... Puedes usar saltos de línea para separar párrafos."
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none leading-relaxed"
                                value={formData.contenido} onChange={handleChange}
                            ></textarea>
                        </div>

                        {/* Botón de Acción */}
                        <div className="pt-6 border-t border-gray-200">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full py-3 rounded-xl font-bold text-white text-lg shadow-md transition transform hover:scale-[1.01] active:scale-[0.99] flex justify-center items-center gap-2
                  ${isLoading
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : (isEditing ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-600 hover:bg-green-700')
                                    }`
                                }
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Guardando...
                                    </>
                                ) : (
                                    isEditing ? 'Guardar Cambios' : 'Publicar Historia'
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CreateBlog;