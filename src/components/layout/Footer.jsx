import { Link } from 'react-router-dom'; // <--- 1. IMPORTANTE: Importar Link

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">

                {/* Columna 1: Información */}
                <div>
                    <h4 className="text-2xl font-extrabold text-green-400 mb-4">Acaxochi-Turismo</h4>
                    <p className="text-sm text-gray-400 mb-4">
                        Descubre el Corazón Verde de Hidalgo. Plataforma de turismo certificada.
                    </p>
                    <p className="text-sm text-gray-300 font-semibold">Contacto:</p>
                    <ul className="space-y-1 text-sm text-gray-400">
                        <li><a href="mailto:info@acaxochiturismo.mx" className="hover:text-green-400">info@acaxochiturismo.mx</a></li>
                        <li>Tel: (776) 123 4567</li>
                    </ul>
                </div>

                {/* Columna 2: Navegación */}
                <div>
                    <h4 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-1">Navegación</h4>
                    <ul className="space-y-3 text-sm">
                        <li>
                            <Link to="/mapa" className="text-gray-400 hover:text-green-400 transition">
                                Mapa Interactivo
                            </Link>
                        </li>
                        <li>
                            <Link to="/actividades" className="text-gray-400 hover:text-green-400 transition">
                                Actividades
                            </Link>
                        </li>
                        <li>
                            <Link to="/eventos" className="text-gray-400 hover:text-green-400 transition">
                                Eventos
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Columna 3: Socios */}
                <div>
                    <h4 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-1">Portal de Socios</h4>
                    <ul className="space-y-3 text-sm">
                        <li>
                            <Link to="/registro" className="text-gray-400 hover:text-green-400 transition">
                                Regístrate como Guía
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Columna 4: Redes Sociales (ICONOS AGREGADOS) */}
                <div>
                    <h4 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-1">Síguenos</h4>
                    <div className="flex space-x-4">

                        {/* Facebook Icon */}
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 bg-gray-800 rounded-full hover:bg-blue-600 flex items-center justify-center transition group"
                            aria-label="Facebook"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385h-3.047v-3.47h3.047v-2.641c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385c5.737-.9 10.125-5.864 10.125-11.854z" />
                            </svg>
                        </a>

                        {/* Instagram Icon */}
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 bg-gray-800 rounded-full hover:bg-pink-600 flex items-center justify-center transition group"
                            aria-label="Instagram"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 group-hover:text-white transition" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.204-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.251-.148-4.771-1.69-4.919-4.919-.058-1.265-.068-1.644-.068-4.849 0-3.204.012-3.584.069-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.21-6.78 2.628-6.99 6.985-.058 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.947.21 4.358 2.628 6.78 6.985 6.99.281.058.69.073.947.073 3.259 0 3.668-.014 4.947-.072 4.354-.21 6.782-2.628 6.989-6.985.058-1.281.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.21-4.359-2.632-6.782-6.989-6.989-1.281-.058-1.689-.073-4.947-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4c0 2.208-1.791 4-4 4zm6.406-11.845c-.796 0-1.442.645-1.442 1.44s.646 1.443 1.442 1.443 1.442-.646 1.442-1.443c0-.795-.646-1.44-1.442-1.44z" />
                            </svg>
                        </a>

                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-10 pt-6 border-t border-gray-700 text-center">
                <p className="text-sm text-gray-500">
                    &copy; {currentYear} Acaxochitlán-Turismo. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
};

export default Footer;