import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../../utils/authService';

const Register = () => {
    const navigate = useNavigate();

    const [role, setRole] = useState('turista');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Formulario unificado
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        password: '',
        // Campos extra para guías
        titulo: '',
        descripcion: '',
        especialidad: 'aventura',
        idioma: 'español',
        foto: '' // Aquí guardaremos la imagen en base64
    });

    const themeColor = role === 'turista' ? 'green' : 'blue';

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Convertir imagen a Base64 para guardarla localmente
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2000000) { // Limite 2MB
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
        setError('');
        setIsLoading(true);

        if (formData.password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            setIsLoading(false);
            return;
        }

        try {
            // Preparamos el objeto final limpiando campos innecesarios si es turista
            const userPayload = {
                nombre: formData.nombre,
                email: formData.email,
                password: formData.password,
                rol: role,
                // Solo guardar extras si es guía
                titulo: role === 'guia' ? formData.titulo : null,
                descripcion: role === 'guia' ? formData.descripcion : null,
                especialidad: role === 'guia' ? formData.especialidad : null,
                idioma: role === 'guia' ? formData.idioma : null,
                foto: formData.foto || (role === 'guia' ? 'https://via.placeholder.com/150' : '')
            };

            const result = await authService.register(userPayload);

            if (result.success) {
                localStorage.setItem('jwt_token', 'token-nuevo-' + result.user.id);
                localStorage.setItem('user_info', JSON.stringify(result.user));
                alert('¡Cuenta creada con éxito!');
                navigate('/login');
            }

        } catch (err) {
            setError(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-100 font-sans antialiased flex items-center justify-center min-h-screen py-10 px-4">

            <div className="w-full max-w-3xl p-8 space-y-8 bg-white rounded-xl shadow-2xl border border-gray-200 relative">

                <Link to="/" className="absolute top-6 left-6 text-gray-400 hover:text-gray-600 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </Link>

                <div className="text-center pt-2">
                    <Link to="/" className="inline-block">
                        <h1 className={`text-3xl font-extrabold text-${themeColor}-700 transition-colors duration-300`}>Acaxochitlán</h1>
                    </Link>
                    <h2 className="mt-4 text-3xl font-bold text-gray-900">Crea tu cuenta</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        ¿Ya tienes cuenta? <Link to="/login" className={`font-medium text-${themeColor}-600 hover:underline`}>Inicia sesión</Link>
                    </p>
                </div>

                {/* SELECCIÓN DE ROL */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                        onClick={() => setRole('turista')}
                        className={`cursor-pointer p-6 rounded-xl border-2 transition-all text-center shadow-sm ${role === 'turista' ? 'border-green-500 bg-green-50' : 'border-transparent bg-white hover:-translate-y-1'}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-10 w-10 mx-auto mb-3 ${role === 'turista' ? 'text-green-600' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M12 20.001v-8.001" /></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">Turista</h3>
                    </div>

                    <div
                        onClick={() => setRole('guia')}
                        className={`cursor-pointer p-6 rounded-xl border-2 transition-all text-center shadow-sm ${role === 'guia' ? 'border-blue-500 bg-blue-50' : 'border-transparent bg-white hover:-translate-y-1'}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-10 w-10 mx-auto mb-3 ${role === 'guia' ? 'text-blue-600' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">Guía Local</h3>
                    </div>
                </div>

                {error && <div className="bg-red-50 text-red-700 p-3 rounded text-sm text-center font-bold border border-red-200">{error}</div>}

                <form className="space-y-4" onSubmit={handleSubmit}>

                    <h4 className="text-xl font-bold text-gray-800 border-b pb-2">Datos de Acceso</h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
                            <input type="text" name="nombre" required value={formData.nombre} onChange={handleChange} className={`mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-${themeColor}-500 focus:border-${themeColor}-500`} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
                            <input type="email" name="email" required value={formData.email} onChange={handleChange} className={`mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-${themeColor}-500 focus:border-${themeColor}-500`} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contraseña</label>
                        <input type="password" name="password" required value={formData.password} onChange={handleChange} className={`mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-${themeColor}-500 focus:border-${themeColor}-500`} />
                    </div>

                    {role === 'turista' && (
                        <div className="bg-green-50 p-5 rounded-xl border border-blue-100 space-y-4 animate-fade-in-up">
                            <h4 className="text-xl font-bold text-green-800 border-b border-green-200 pb-2">Perfil de Turista</h4>

                            <div>
                                <label className="block text-sm font-medium text-green-900">Descripción / Biografía</label>
                                <textarea name="descripcion" rows="3" required value={formData.descripcion} onChange={handleChange} className="mt-1 block w-full p-3 border border-green-200 rounded-lg focus:ring-green-500 focus:border-green-500"></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-green-900">Foto de Perfil</label>
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="mt-1 block w-full text-sm text-green-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200" />
                                {formData.foto && <img src={formData.foto} alt="Preview" className="mt-3 w-20 h-20 rounded-full object-cover border-4 border-white shadow-md" />}
                            </div>
                        </div>
                    )}



                    {/* --- CAMPOS EXCLUSIVOS PARA GUÍAS --- */}
                    {role === 'guia' && (
                        <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 space-y-4 animate-fade-in-up">
                            <h4 className="text-xl font-bold text-blue-800 border-b border-blue-200 pb-2">Perfil Profesional</h4>

                            <div>
                                <label className="block text-sm font-medium text-blue-900">Título Profesional (Ej: Experto en Montañismo)</label>
                                <input type="text" name="titulo" required value={formData.titulo} onChange={handleChange} className="mt-1 block w-full p-3 border border-blue-200 rounded-lg focus:ring-blue-500 focus:border-blue-500" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-blue-900">Especialidad</label>
                                    <select name="especialidad" value={formData.especialidad} onChange={handleChange} className="mt-1 block w-full p-3 border border-blue-200 rounded-lg bg-white">
                                        <option value="aventura">Aventura Extrema</option>
                                        <option value="cultura">Cultura e Historia</option>
                                        <option value="naturaleza">Naturaleza y Flora</option>
                                        <option value="gastronomia">Gastronomía</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-blue-900">Idioma Principal</label>
                                    <select name="idioma" value={formData.idioma} onChange={handleChange} className="mt-1 block w-full p-3 border border-blue-200 rounded-lg bg-white">
                                        <option value="español">Español</option>
                                        <option value="ingles">Inglés</option>
                                        <option value="otomi">Otomí</option>
                                        <option value="frances">Francés</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-900">Descripción / Biografía</label>
                                <textarea name="descripcion" rows="3" required value={formData.descripcion} onChange={handleChange} className="mt-1 block w-full p-3 border border-blue-200 rounded-lg focus:ring-blue-500 focus:border-blue-500"></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-900">Foto de Perfil</label>
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="mt-1 block w-full text-sm text-blue-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200" />
                                {formData.foto && <img src={formData.foto} alt="Preview" className="mt-3 w-20 h-20 rounded-full object-cover border-4 border-white shadow-md" />}
                            </div>
                        </div>
                    )}

                    <button type="submit" disabled={isLoading} className={`w-full text-white font-bold py-3 rounded-lg shadow-md transition transform active:scale-95 ${isLoading ? 'bg-gray-400' : `bg-${themeColor}-600 hover:bg-${themeColor}-700`}`}>
                        {isLoading ? 'Registrando...' : `Registrarse como ${role === 'turista' ? 'Turista' : 'Guía'}`}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;