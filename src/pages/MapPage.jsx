import { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/layout/Navbar';

// --- CONFIGURACIÓN DE ICONOS (Igual que antes) ---
import iconMarker from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: iconRetina,
    iconUrl: iconMarker,
    shadowUrl: iconShadow,
});

// Iconos personalizados
const customIcons = {
    natural: new L.Icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png', shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png', iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41] }),
    cultura: new L.Icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png', shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png', iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41] }),
    servicios: new L.Icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png', shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png', iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41] })
};

const MapPage = () => {
    const [selectedCategories, setSelectedCategories] = useState(['natural', 'cultura', 'servicios']);
    const [userDistance, setUserDistance] = useState(null);
    const mapRef = useRef(null);

    const CENTER_COORDS = { lat: 20.1585, lng: -98.2050 };

    const puntosInteres = [
        { id: 1, lat: 20.158318403156077, lng: -98.20356817338272, title: "Centro Histórico", cat: "cultura", desc: "Plaza principal y Parroquia." },
        { id: 2, lat: 20.199077848982068, lng: -98.16459592319768, title: "Cascada de Chimalapa", cat: "natural", desc: "Impresionante caída de agua." },
        { id: 3, lat: 20.139688454074022, lng: -98.1331362059914, title: "Presa El Tejocotal", cat: "natural", desc: "Paseos en lancha y campo." },
        { id: 4, lat: 20.159860449624162, lng: -98.20270288037517, title: "Hotel La Terraza", cat: "servicios", desc: "Hospedaje cómodo." },
        { id: 5, lat: 20.15728886277545, lng: -98.20430907318097, title: "Restaurante La Herencia", cat: "servicios", desc: "Comida típica." },
        { id: 6, lat: 20.15865031365873, lng: -98.20338852908844, title: "Museo Arqueológico", cat: "cultura", desc: "Piezas prehispánicas." }
    ];

    const filteredPoints = puntosInteres.filter(p => selectedCategories.includes(p.cat));

    const handleFilterChange = (cat) => {
        setSelectedCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    const handleLocateUser = () => {
        const map = mapRef.current;
        if (!map) return;

        map.locate().on("locationfound", function (e) {
            map.flyTo(e.latlng, 14);
            L.popup().setLatLng(e.latlng).setContent("📍 ¡Estás aquí!").openOn(map);
            const distMeters = map.distance(e.latlng, [CENTER_COORDS.lat, CENTER_COORDS.lng]);
            setUserDistance((distMeters / 1000).toFixed(2));
        }).on("locationerror", function (e) {
            alert("No pudimos acceder a tu ubicación. Asegúrate de tener el GPS activado.");
        });
    };

    // Helper para obtener nombres amigables y colores
    const getCategoryDetails = (cat) => {
        switch (cat) {
            case 'natural': return { label: 'Naturaleza', color: 'bg-green-500', text: 'text-green-600', ring: 'focus:ring-green-500' };
            case 'cultura': return { label: 'Cultura', color: 'bg-blue-500', text: 'text-blue-600', ring: 'focus:ring-blue-500' };
            case 'servicios': return { label: 'Hospedaje/Comida', color: 'bg-yellow-500', text: 'text-yellow-600', ring: 'focus:ring-yellow-500' };
            default: return { label: cat, color: 'bg-gray-500', text: 'text-gray-600', ring: 'focus:ring-gray-500' };
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
            <Navbar />

            <main className="flex flex-col lg:flex-row flex-grow h-full overflow-hidden relative">

                <aside className="w-full lg:w-80 bg-white shadow-2xl z-20 flex flex-col h-1/3 lg:h-full overflow-y-auto border-r border-gray-200">
                    <div className="p-6">
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Explora la Región</h1>
                        <p className="text-sm text-gray-500 mb-6 pb-4 border-b">
                            Encuentra los mejores puntos de Acaxochitlán.
                        </p>

                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Filtrar por Categoría</h3>

                            {/* --- AQUÍ ESTÁN LOS FILTROS CON PUNTOS DE COLOR --- */}
                            <div className="space-y-3">
                                {['natural', 'cultura', 'servicios'].map(cat => {
                                    const details = getCategoryDetails(cat); // Obtenemos colores y nombres
                                    return (
                                        <label key={cat} className="flex items-center p-2 rounded-lg hover:bg-white hover:shadow-sm transition cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(cat)}
                                                onChange={() => handleFilterChange(cat)}
                                                className={`h-5 w-5 rounded focus:ring-2 mr-3 ${details.text} ${details.ring}`}
                                            />
                                            <span className="font-medium text-gray-700">{details.label}</span>

                                            {/* ESTE ES EL PUNTO DE COLOR (ml-auto lo empuja a la derecha) */}
                                            <span className={`ml-auto w-3 h-3 rounded-full ${details.color}`}></span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        <button
                            onClick={handleLocateUser}
                            className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition duration-300 flex items-center justify-center shadow-lg hover:shadow-indigo-500/30 mb-4"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            Calcular Ruta y Distancia
                        </button>

                        {userDistance && (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-4 animate-fade-in-up">
                                <p className="text-gray-600 text-sm mb-1">Distancia al Centro:</p>
                                <p className="text-3xl font-extrabold text-green-700 mb-3">{userDistance} km</p>

                                <a
                                    href={`https://www.google.com/maps/dir/?api=1&destination=${CENTER_COORDS.lat},${CENTER_COORDS.lng}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-center bg-white text-green-700 font-bold py-2 rounded-lg border border-green-300 hover:bg-green-600 hover:text-white transition flex items-center justify-center"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                    </svg>
                                    Abrir GPS en Google Maps
                                </a>
                            </div>
                        )}

                    </div>

                    <div className="mt-auto p-4 bg-gray-50 text-center text-xs text-gray-400 border-t">
                        Mostrando <span className="font-bold text-gray-700">{filteredPoints.length}</span> puntos de interés.
                    </div>
                </aside>

                {/* MAPA */}
                <section className="w-full lg:flex-1 h-2/3 lg:h-full relative bg-gray-200">
                    <MapContainer
                        center={[CENTER_COORDS.lat, CENTER_COORDS.lng]}
                        zoom={13}
                        style={{ height: '100%', width: '100%', zIndex: 0 }}
                        ref={mapRef}
                    >
                        <TileLayer
                            attribution='© AcaxchitlanTravel'
                            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                        />

                        {filteredPoints.map((punto) => (
                            <Marker
                                key={punto.id}
                                position={[punto.lat, punto.lng]}
                                icon={customIcons[punto.cat]}
                            >
                                <Popup>
                                    <div className="text-center p-1">
                                        <h3 className="font-bold text-gray-800 text-lg mb-1">{punto.title}</h3>
                                        <p className="text-gray-600 text-sm mb-2">{punto.desc}</p>
                                        <a
                                            href={`https://www.google.com/maps/dir/?api=1&destination=${punto.lat},${punto.lng}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-indigo-600 font-bold hover:underline"
                                        >
                                            📍 Cómo llegar aquí
                                        </a>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}

                    </MapContainer>
                </section>

            </main>
        </div>
    );
};

export default MapPage;