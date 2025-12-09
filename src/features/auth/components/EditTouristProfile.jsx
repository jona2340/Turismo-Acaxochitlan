import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { authService } from '../../../utils/authService';
import Swal from 'sweetalert2';

const EditTouristProfile = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState(null);

    // Estado simplificado (Solo lo que el turista puede editar)
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '', // Biografía
        foto: ''
    });

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user_info'));

        // Validaciones de seguridad
        if (!storedUser) {
            navigate('/login');
            return;
        }
        if (storedUser.rol !== 'turista') {
            // Si entra un guía aquí por error, lo mandamos a su perfil correcto
            navigate('/perfil');
            return;
        }

        setUser(storedUser);
        setFormData({
            nombre: storedUser.nombre || '',
            descripcion: storedUser.descripcion || '',
            foto: storedUser.foto || ''
        });
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2000000) {
                Swal.fire('Error', 'La imagen es muy pesada. Máximo 2MB.', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, foto: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Usamos la misma función de update del servicio
            const result = await authService.updateUser(user.id, formData);
            if (result.success) {
                Swal.fire({
                    icon: 'success',
                    title: '¡Perfil Actualizado!',
                    text: 'Tu información de viajero se ha guardado.',
                    showConfirmButton: false,
                    timer: 1500
                }).then(() => {
                    setUser(result.user);
                });
            }
        } catch (error) {
            Swal.fire('Error', 'No se pudo actualizar el perfil.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">

                    {/* Encabezado Verde (Tema Turista) */}
                    <div className="px-8 py-6 text-white bg-green-600">
                        <h1 className="text-2xl font-bold">Mi Perfil de Viajero</h1>
                        <p className="text-green-100 text-sm opacity-90">
                            Personaliza cómo te ven los demás en la comunidad.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">

                        {/* FOTO DE PERFIL */}
                        <div className="flex flex-col items-center mb-6">
                            <div className="relative w-32 h-32 mb-4">
                                {formData.foto ? (
                                    <img
                                        src={formData.foto}
                                        alt="Perfil"
                                        className="w-full h-full rounded-full object-cover border-4 border-green-100 shadow-md"
                                    />
                                ) : (
                                    <div className="w-full h-full rounded-full bg-green-100 flex items-center justify-center text-green-600 text-4xl font-bold border-4 border-white shadow-md">
                                        {formData.nombre.charAt(0).toUpperCase()}
                                    </div>
                                )}

                                <label className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full cursor-pointer hover:bg-green-700 shadow-sm transition transform hover:scale-110">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                    </svg>
                                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </label>
                            </div>
                            <p className="text-xs text-gray-500">Haz clic en el lápiz para cambiar tu foto</p>
                        </div>

                        {/* NOMBRE */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                            <input
                                type="text" name="nombre" required
                                value={formData.nombre} onChange={handleChange}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                            />
                        </div>

                        {/* BIOGRAFÍA */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Biografía / Intereses</label>
                            <textarea
                                name="descripcion" rows="4"
                                value={formData.descripcion} onChange={handleChange}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                                placeholder="Cuéntanos qué lugares te gusta visitar, tu comida favorita..."
                            ></textarea>
                        </div>

                        {/* BOTONES */}
                        <div className="pt-6 border-t flex justify-end gap-4">
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="px-6 py-3 rounded-lg text-gray-600 hover:bg-gray-100 font-medium transition"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="px-8 py-3 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700 shadow-md transition transform hover:scale-105 flex items-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Guardando...
                                    </>
                                ) : 'Guardar Cambios'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default EditTouristProfile;