import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authService } from '../../utils/authService';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);        // Estado del Sidebar (Menú móvil)
    const [isProfileOpen, setIsProfileOpen] = useState(false); // Menú de usuario (Dropdown)
    const [user, setUser] = useState(null);

    const location = useLocation();
    const navigate = useNavigate();
    const dropdownRef = useRef(null); // Para detectar clics fuera del menú de perfil

    // Lista de navegación segura
    const navLinks = [
        { name: 'Inicio', path: '/' },
        { name: 'Mapa', path: '/mapa' },
        { name: 'Actividades', path: '/actividades' },
        { name: 'Eventos', path: '/eventos' },
        { name: 'Blog', path: '/blog' },
        { name: 'Guías', path: '/guias' },
        { name: 'Recorrido Virtual', path: '/recorrido-virtual' }
    ];

    // 1. CARGAR USUARIO AL INICIAR
    useEffect(() => {
        const storedUser = localStorage.getItem('user_info');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, [location]);

    // 2. CERRAR DROPDOWN SI HACES CLIC AFUERA
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        authService.logout();
        setUser(null);
        navigate('/');
        window.location.reload();
    };

    const getLinkClass = (path) => {
        const baseClass = "font-medium transition duration-200";
        const activeClass = "text-green-700 font-bold border-b-2 border-green-600";
        const inactiveClass = "text-gray-700 hover:text-green-600";
        return location.pathname === path ? `${baseClass} ${activeClass}` : `${baseClass} ${inactiveClass}`;
    };

    return (
        <>
            <nav className="bg-white shadow-xl sticky top-0 z-40 transition-all duration-300">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">

                    {/* SECCIÓN IZQUIERDA: HAMBURGUESA + LOGO */}
                    <div className="flex items-center gap-4">

                        {/* BOTÓN MENÚ HAMBURGUESA (MÓVIL) */}
                        <button
                            onClick={() => setIsOpen(true)}
                            className="md:hidden text-gray-700 hover:text-green-600 p-1 focus:outline-none transition-transform hover:scale-110"
                            aria-label="Abrir menú"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>

                        {/* LOGO */}
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="bg-green-600 text-white p-2 rounded-lg group-hover:bg-green-700 transition">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div>
                                <span className="text-2xl font-extrabold text-gray-800 tracking-tight block leading-none">Acaxochitlán</span>
                                <span className="text-xs font-bold text-green-600 tracking-widest uppercase">Turismo Oficial</span>
                            </div>
                        </Link>
                    </div>

                    {/* MENÚ DE ESCRITORIO (CENTRAL) */}
                    <div className="hidden md:flex space-x-6 items-center">
                        {navLinks.map((link) => (
                            <Link key={link.name} to={link.path} className={getLinkClass(link.path)}>
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* ÁREA DE USUARIO (DERECHA) */}
                    <div className="flex items-center space-x-4">
                        {user ? (
                            <div className="relative" ref={dropdownRef}>
                                {/* Botón que activa el menú de usuario */}
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-3 focus:outline-none hover:bg-gray-50 p-2 rounded-lg transition"
                                >
                                    <div className="text-right hidden sm:block">
                                        <p className="text-sm font-bold text-gray-800 leading-none">{user.nombre}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full uppercase font-bold tracking-wider ${user.rol === 'guia' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                            {user.rol}
                                        </span>
                                    </div>

                                    {/* --- AVATAR INTELIGENTE (FOTO O INICIAL) --- */}
                                    {user.foto ? (
                                        <img
                                            src={user.foto}
                                            alt={user.nombre}
                                            className="w-9 h-9 rounded-full object-cover border border-gray-300 shadow-sm"
                                        />
                                    ) : (
                                        <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold border border-gray-300">
                                            {user.nombre ? user.nombre.charAt(0).toUpperCase() : 'U'}
                                        </div>
                                    )}

                                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 text-gray-500 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>

                                {/* MENÚ DESPLEGABLE USUARIO (DROPDOWN) */}
                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fade-in-down">

                                        {/* Cabecera Móvil (solo visible si se oculta el nombre arriba) */}
                                        <div className="sm:hidden px-4 py-3 border-b border-gray-100 bg-gray-50">
                                            <p className="text-sm font-bold text-gray-800">{user.nombre}</p>
                                            <span className="text-xs text-gray-500 capitalize">{user.rol}</span>
                                        </div>

                                        {/* OPCIONES SEGÚN ROL */}
                                        {user.rol === 'guia' ? (
                                            <>
                                                <div className="px-4 py-2 bg-blue-50 border-b border-blue-100">
                                                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Panel de Guía</p>
                                                </div>
                                                <Link to="/administar-actividades" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition" onClick={() => setIsProfileOpen(false)}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                                                    Gestionar Actividades
                                                </Link>
                                                <Link to="/administar-blogs" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition" onClick={() => setIsProfileOpen(false)}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16.862 3.487a2.1 2.1 0 113.03 2.93L7.5 18.81 3 19.5l.69-4.5L16.862 3.487z" /> </svg>
                                                    Blog
                                                </Link>
                                                <Link to="/perfil" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition" onClick={() => setIsProfileOpen(false)}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                                    Mi Perfil
                                                </Link>
                                            </>
                                        ) : (
                                            <>
                                                <div className="px-4 py-2 bg-green-50 border-b border-green-100">
                                                    <p className="text-xs font-bold text-green-600 uppercase tracking-wider">Panel de Viajero</p>
                                                </div>
                                                <Link to="/mi-panel" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition" onClick={() => setIsProfileOpen(false)}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                                    Mis Reservaciones
                                                </Link>
                                                <Link to="/perfil-turista" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition" onClick={() => setIsProfileOpen(false)}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                                    Mi Perfil
                                                </Link>
                                            </>
                                        )}

                                        <div className="border-t border-gray-100 my-1"></div>

                                        <button onClick={handleLogout} className="w-full flex items-center px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition font-medium">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                                            Cerrar Sesión
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="bg-gray-900 text-white px-4 py-2 rounded-full font-semibold hover:bg-gray-700 transition shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 text-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>
                                <span className="hidden sm:inline">Ingresar</span>
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* SIDEBAR DRAWER (MENÚ LATERAL MÓVIL) */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={() => setIsOpen(false)}
            ></div>

            <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>

                <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                    <span className="text-xl font-extrabold text-gray-800">Menú</span>
                    <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-red-500 p-1 rounded-full hover:bg-white transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="py-4 flex flex-col h-full overflow-y-auto">

                    {/* ENLACES MÓVILES GENERADOS DESDE LA LISTA SEGURA */}
                    <div className="px-2 space-y-1">
                        {navLinks.map((link) => {
                            const active = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`block px-4 py-3 rounded-lg text-base font-medium transition ${active ? 'bg-green-50 text-green-700 font-bold' : 'text-gray-600 hover:bg-gray-50 hover:text-green-600'}`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    {!user && (
                        <div className="mt-auto p-4 border-t border-gray-100">
                            <Link to="/login" className="flex items-center justify-center w-full bg-green-600 text-white font-bold py-3 rounded-xl shadow-md hover:bg-green-700 transition" onClick={() => setIsOpen(false)}>
                                Iniciar Sesión
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Navbar;