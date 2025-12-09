import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../../utils/authService'; // <--- Importar servicio
import Swal from 'sweetalert2'

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Llamamos a nuestro servicio de Login
      const result = await authService.login(formData.email, formData.password);

      if (result.success) {
        // Guardar sesión
        localStorage.setItem('jwt_token', result.token);
        localStorage.setItem('user_info', JSON.stringify(result.user));

        Swal.fire({
          title: "Bienvenido",
          icon: "success",
          draggable: true
        });
        
        // Redirigir
        navigate('/');
      }

    } catch (err) {
      // Si las credenciales fallan, mostramos el error que viene del servicio
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 font-sans antialiased flex items-center justify-center min-h-screen py-10 px-4">

      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-xl shadow-2xl border border-gray-200 relative">

        {/* BOTÓN DE REGRESO */}
        <Link
          to="/"
          className="absolute top-4 left-4 text-gray-400 hover:text-green-600 transition p-2 rounded-full hover:bg-gray-100"
          title="Volver al inicio"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </Link>

        {/* ENCABEZADO */}
        <div className="text-center pt-2">
          <Link to="/" className="inline-block">
            <h1 className="text-3xl font-extrabold text-green-700 hover:text-green-800 transition">
              Acaxochitlán
            </h1>
          </Link>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            Inicia Sesión
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Bienvenido de nuevo
          </p>
        </div>

        {/* MENSAJE DE ERROR */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-red-700 text-sm animate-pulse">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* FORMULARIO */}
        <form className="space-y-6" onSubmit={handleSubmit}>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              📧 Correo Electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="ejemplo@correo.com"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              🔒 Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm transition"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-bold text-white transition duration-200 
                ${isLoading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-[1.02]'}`
              }
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Verificando...
                </span>
              ) : 'Entrar'}
            </button>
          </div>
        </form>

        <div className="text-center mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            ¿No tienes cuenta? <Link to="/registro" className="text-green-600 font-semibold hover:underline">Regístrate aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;