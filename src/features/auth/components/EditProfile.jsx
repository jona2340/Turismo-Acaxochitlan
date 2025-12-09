import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { authService } from '../../../utils/authService';

const EditProfile = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState(null);

    // Estados del formulario
    const [formData, setFormData] = useState({
        nombre: '',
        titulo: '',
        descripcion: '',
        especialidad: '',
        idioma: '',
        foto: ''
    });

    // Cargar datos actuales
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user_info'));
        if (!storedUser) {
            navigate('/login');
            return;
        }
        setUser(storedUser);
        setFormData({
            nombre: storedUser.nombre || '',
            titulo: storedUser.titulo || '',
            descripcion: storedUser.descripcion || '',
            especialidad: storedUser.especialidad || 'aventura',
            idioma: storedUser.idioma || 'espanol',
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
                alert("La imagen es muy pesada. Máximo 2MB.");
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
            const result = await authService.updateUser(user.id, formData);
            if (result.success) {
                alert("¡Perfil actualizado correctamente!");
                // La función updateUser ya actualiza el localStorage, pero forzamos recarga visual
                navigate('/guias'); // O donde prefieras
            }
        } catch (error) {
            alert("Error al actualizar: " + error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">

                    <div className="bg-blue-600 px-8 py-6 text-white">
                        <h1 className="text-2xl font-bold">Editar Mi Perfil</h1>
                        <p className="text-blue-100 text-sm">Mantén tu información actualizada para atraer más turistas.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">

                        {/* FOTO DE PERFIL */}
                        <div className="flex flex-col items-center mb-6">
                            <div className="relative w-32 h-32 mb-4">
                                <img
                                    src={formData.foto || "https://via.placeholder.com/150"}
                                    alt="Preview"
                                    className="w-full h-full rounded-full object-cover border-4 border-gray-100 shadow-md"
                                />
                                <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 shadow-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                    </svg>
                                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </label>
                            </div>
                            <p className="text-xs text-gray-500">Haz clic en el lápiz para cambiar la foto.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                                <input type="text" name="nombre" required value={formData.nombre} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Título Profesional</label>
                                <input type="text" name="titulo" placeholder="Ej: Experto en Aves" required value={formData.titulo} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Especialidad</label>
                                <select name="especialidad" value={formData.especialidad} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-white">
                                    <option value="aventura">Aventura Extrema</option>
                                    <option value="cultura">Cultura e Historia</option>
                                    <option value="naturaleza">Naturaleza y Flora</option>
                                    <option value="gastronomia">Gastronomía</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Idioma Principal</label>
                                <select name="idioma" value={formData.idioma} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-white">
                                    <option value="espanol">Español</option>
                                    <option value="ingles">Inglés</option>
                                    <option value="otomi">Otomí</option>
                                    <option value="frances">Francés</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Biografía / Sobre mí</label>
                            <textarea name="descripcion" rows="4" required value={formData.descripcion} onChange={handleChange} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                        </div>

                        <div className="pt-4 border-t flex justify-end gap-4">
                            <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 rounded-lg text-gray-600 hover:bg-gray-100 font-medium">Cancelar</button>
                            <button type="submit" disabled={isLoading} className="px-8 py-3 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-md transition transform hover:scale-105">
                                {isLoading ? 'Guardando...' : 'Guardar Cambios'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default EditProfile;