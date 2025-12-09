import { useState } from 'react';
// Asegúrate de que tus componentes estén en esta carpeta 'layout', si no, quita '/layout'
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const VirtualTour = () => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className="flex flex-col min-h-screen bg-gray-900 font-sans">
            <Navbar />

            <main className="flex-grow flex flex-col">
                {/* ENCABEZADO */}
                <div className="bg-gray-800 text-white py-6 shadow-lg z-10 relative border-b border-gray-700">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-2xl lg:text-3xl font-extrabold mb-1 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                            Recorrido Virtual 360°
                        </h1>
                        <p className="text-gray-400 text-xs lg:text-sm max-w-2xl mx-auto">
                            Explora cada rincón como si estuvieras ahí. Arrastra para girar y haz clic para moverte.
                        </p>
                    </div>
                </div>

                {/* CONTENEDOR PRINCIPAL 
                    La altura está ajustada a 85vh en móviles y 90vh en escritorio para que sea gigante.
                */}
                <div className="relative w-full h-[85vh] lg:h-[90vh] bg-black group">

                    {/* Spinner de Carga */}
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center z-0">
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                                <p className="text-green-400 font-mono text-sm animate-pulse tracking-widest">CARGANDO ENTORNO 3D...</p>
                            </div>
                        </div>
                    )}

                    {/* IFRAME MATTEPORT (Tu ID: 5E3mvA6R4X1) */}
                    <iframe
                        src="https://my.matterport.com/show/?m=5E3mvA6R4X1&play=1&qs=1"
                        className={`w-full h-full absolute inset-0 z-10 transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                        allow="xr-spatial-tracking; fullscreen"
                        allowFullScreen
                        frameBorder="0"
                        onLoad={() => setIsLoading(false)}
                        title="Recorrido Virtual"
                    ></iframe>

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default VirtualTour;