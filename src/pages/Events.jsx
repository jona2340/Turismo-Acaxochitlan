import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Events = () => {
    // 1. ESTADOS PARA LOS FILTROS
    const [selectedLocation, setSelectedLocation] = useState('todo');
    const [selectedDateFilter, setSelectedDateFilter] = useState('todos'); // 'todos', 'finde', 'semana', 'mes'
    const [selectedTypes, setSelectedTypes] = useState([]); // Array para checkboxes

    // 2. DATOS (Mejorados con 'fechaObj' y 'tipo' para poder filtrar)
    // Nota: Para simular fechas, asumiremos que "hoy" es 1 de Enero de 2025
    const eventsData = [
        {
            id: 1,
            mes: "DICIEMBRE",
            dia: "15",
            diaSemana: "SÁBADO",
            titulo: "Feria del Pulque y la Barbacoa 2025",
            descripcion: "El evento más esperado del año. Degustación de pulques artesanales.",
            hora: "10:00 AM - 6:00 PM",
            lugar: "Jardín Principal, Centro",
            ubicacionKey: "centro", // Para filtrar por lugar
            tipo: "festival",       // Para filtrar por categoría
            fechaObj: new Date(2024, 11, 15), // Año, Mes (0-11), Día
            tags: ["Gastronomía", "Gratuito"],
            color: "red",
            btnTexto: "Ver Detalles"
        },
        {
            id: 2,
            mes: "ENERO",
            dia: "05",
            diaSemana: "DOMINGO",
            titulo: 'Primer Rally de Bicicletas "Bosque de Niebla"',
            descripcion: "Ruta de 40km con ascenso moderado. Premios para las categorías juvenil y libre.",
            hora: "7:00 AM (Salida)",
            lugar: "Explanada de Teyombo",
            ubicacionKey: "teyombo",
            tipo: "deportivo",
            fechaObj: new Date(2025, 0, 5), // Enero 5, 2025
            tags: ["Deportivo", "Requiere Inscripción"],
            color: "green",
            btnTexto: "Inscribirse"
        },
        {
            id: 3,
            mes: "FEBRERO",
            dia: "02",
            diaSemana: "VIERNES",
            titulo: "Danza de los Quetzales y Carnaval",
            descripcion: "Celebración de la Candelaria con la presentación de grupos de danza tradicional.",
            hora: "A partir de 5:00 PM",
            lugar: "Atrio de la Parroquia",
            ubicacionKey: "centro",
            tipo: "tradicional",
            fechaObj: new Date(2025, 1, 2), // Febrero 2, 2025
            tags: ["Tradicional", "Cultural"],
            color: "indigo",
            btnTexto: "Guardar en Calendario"
        },
        // Agregamos uno más para probar el filtro de "Cultural"
        {
            id: 4,
            mes: "ENERO",
            dia: "20",
            diaSemana: "SÁBADO",
            titulo: "Exposición de Arte Local",
            descripcion: "Pintura y escultura de artistas de la región.",
            hora: "12:00 PM",
            lugar: "Casa de Cultura, San Andrés",
            ubicacionKey: "san-andres",
            tipo: "cultural",
            fechaObj: new Date(2025, 0, 20),
            tags: ["Cultural", "Arte"],
            color: "indigo",
            btnTexto: "Ver Galería"
        }
    ];

    // 3. MANEJADORES DE CAMBIOS (HANDLERS)
    const handleTypeChange = (e) => {
        const value = e.target.value;
        if (e.target.checked) {
            setSelectedTypes([...selectedTypes, value]); // Agregar
        } else {
            setSelectedTypes(selectedTypes.filter(t => t !== value)); // Quitar
        }
    };

    // 4. LÓGICA DE FILTRADO (El cerebro)
    const filteredEvents = useMemo(() => {
        return eventsData.filter(event => {
            // A. Filtro por Ubicación
            if (selectedLocation !== 'todo' && event.ubicacionKey !== selectedLocation) {
                return false;
            }

            // B. Filtro por Tipo (Checkboxes)
            // Si hay tipos seleccionados, el evento debe coincidir con alguno. Si no hay, pasan todos.
            if (selectedTypes.length > 0 && !selectedTypes.includes(event.tipo)) {
                return false;
            }

            // C. Filtro por Fecha (Simulado)
            // Simulamos que "HOY" es 1 de Enero de 2025 para que veas los filtros funcionar
            const today = new Date(2025, 0, 1);

            if (selectedDateFilter === 'finde') {
                // Lógica simple: Eventos en los próximos 7 días que sean Viernes, Sábado o Domingo
                const diffTime = event.fechaObj - today;
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                const dayOfWeek = event.fechaObj.getDay(); // 0=Dom, 6=Sab
                if (diffDays < 0 || diffDays > 7 || (dayOfWeek !== 0 && dayOfWeek !== 6 && dayOfWeek !== 5)) return false;
            }

            if (selectedDateFilter === 'semana') {
                // Eventos en los próximos 7 días
                const diffTime = event.fechaObj - today;
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays < 0 || diffDays > 7) return false;
            }

            if (selectedDateFilter === 'mes') {
                // Eventos del mismo mes que "hoy" (Enero)
                if (event.fechaObj.getMonth() !== today.getMonth() || event.fechaObj.getFullYear() !== today.getFullYear()) return false;
            }

            return true;
        });
    }, [selectedLocation, selectedTypes, selectedDateFilter]);


    // Función auxiliar estilos
    const getColorClasses = (color) => {
        const colors = {
            red: { border: 'border-red-500', textDay: 'text-red-600', badge: 'bg-red-100 text-red-800' },
            green: { border: 'border-green-500', textDay: 'text-green-600', badge: 'bg-green-100 text-green-800' },
            indigo: { border: 'border-indigo-500', textDay: 'text-indigo-600', badge: 'bg-indigo-100 text-indigo-800' },
        };
        return colors[color] || colors.indigo;
    };

    // Función para estilos de botones de filtro fecha
    const getDateBtnClass = (filterName) => {
        const base = "py-2 rounded-lg text-sm font-medium transition w-full ";
        if (selectedDateFilter === filterName) {
            return base + "bg-indigo-600 text-white shadow-md"; // Activo
        }
        return base + "bg-indigo-100 text-indigo-800 hover:bg-indigo-200"; // Inactivo
    };

    return (
        <div className="bg-green-50 font-sans antialiased min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow">
                <header className="bg-green-700 text-white pt-16 pb-10 shadow-inner">
                    <div className="container mx-auto px-4">
                        <h1 className="text-4xl lg:text-5xl font-extrabold mb-2">Calendario de Eventos Locales</h1>
                        <p className="text-lg text-indigo-200">
                            Descubre lo que sucede en Acaxochitlán: ferias, festivales y tradiciones.
                        </p>
                    </div>
                </header>

                <section className="container mx-auto px-4 py-12 lg:flex lg:space-x-8">

                    {/* SIDEBAR FILTROS */}
                    <aside className="lg:w-1/4 mb-10 lg:mb-0">
                        <div className="bg-white p-6 rounded-xl shadow-xl sticky top-24 border border-green-100">

                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold text-green-800">Filtrar</h3>
                                {/* Botón para limpiar filtros */}
                                <button
                                    onClick={() => { setSelectedLocation('todo'); setSelectedDateFilter('todos'); setSelectedTypes([]); }}
                                    className="text-xs text-indigo-600 hover:underline"
                                >
                                    Limpiar todo
                                </button>
                            </div>

                            {/* 1. FECHAS RÁPIDAS (Botones funcionales) */}
                            <div className="mb-6 pb-4 border-b border-gray-100">
                                <h4 className="font-semibold text-green-700 mb-3">Fechas Rápidas</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    <button onClick={() => setSelectedDateFilter('finde')} className={getDateBtnClass('finde')}>
                                        Este Finde
                                    </button>
                                    <button onClick={() => setSelectedDateFilter('semana')} className={getDateBtnClass('semana')}>
                                        Esta Semana
                                    </button>
                                    <button onClick={() => setSelectedDateFilter('mes')} className={getDateBtnClass('mes')}>
                                        Este Mes
                                    </button>
                                    <button onClick={() => setSelectedDateFilter('todos')} className={getDateBtnClass('todos')}>
                                        Ver Todos
                                    </button>
                                </div>
                            </div>

                            {/* 2. CATEGORÍA (Checkboxes funcionales) */}
                            <div className="mb-6 pb-4 border-b border-gray-100">
                                <h4 className="font-semibold text-gray-700 mb-3">Categoría</h4>
                                {[
                                    { val: 'festival', label: 'Festival / Feria' },
                                    { val: 'cultural', label: 'Cultural / Artístico' },
                                    { val: 'deportivo', label: 'Deportivo / Rally' },
                                    { val: 'tradicional', label: 'Religioso / Tradicional' }
                                ].map((type) => (
                                    <label key={type.val} className="flex items-center text-gray-600 mb-2 cursor-pointer hover:text-indigo-600">
                                        <input
                                            type="checkbox"
                                            value={type.val}
                                            checked={selectedTypes.includes(type.val)}
                                            onChange={handleTypeChange}
                                            className="mr-2 text-indigo-600 focus:ring-indigo-500 rounded"
                                        />
                                        {type.label}
                                    </label>
                                ))}
                            </div>

                            {/* 3. UBICACIÓN (Select funcional) */}
                            <div className="mb-4">
                                <h4 className="font-semibold text-gray-700 mb-3">Ubicación</h4>
                                <select
                                    value={selectedLocation}
                                    onChange={(e) => setSelectedLocation(e.target.value)}
                                    className="w-full border-gray-300 rounded-lg p-2 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-500 outline-none"
                                >
                                    <option value="todo">Todo Acaxochitlán</option>
                                    <option value="centro">Centro Histórico</option>
                                    <option value="teyombo">Teyombo</option>
                                    <option value="san-andres">San Andrés</option>
                                </select>
                            </div>

                        </div>
                    </aside>

                    {/* LISTA DE EVENTOS */}
                    <div className="lg:w-3/4">
                        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">
                            Resultados ({filteredEvents.length})
                        </h2>

                        <div className="space-y-6">
                            {filteredEvents.length > 0 ? (
                                filteredEvents.map((evento) => {
                                    const styles = getColorClasses(evento.color);

                                    return (
                                        <div key={evento.id} className="bg-white p-6 rounded-xl shadow-xl border border-gray-100 flex flex-col md:flex-row items-start md:space-x-6 hover:shadow-2xl transition duration-300 group">

                                            {/* Fecha */}
                                            <div className={`flex-shrink-0 text-center border-r-4 ${styles.border} pr-6 w-full md:w-auto mb-4 md:mb-0`}>
                                                <p className="text-sm font-semibold text-gray-500 uppercase">{evento.mes}</p>
                                                <p className="text-6xl font-extrabold text-gray-900 leading-none">{evento.dia}</p>
                                                <p className={`text-lg font-semibold ${styles.textDay}`}>{evento.diaSemana}</p>
                                            </div>

                                            {/* Info */}
                                            <div className="flex-grow">
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                    {evento.tags.map((tag, idx) => (
                                                        <span key={idx} className={`${styles.badge} text-sm font-medium px-3 py-1 rounded-full`}>
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                                                    {evento.titulo}
                                                </h3>
                                                <p className="text-gray-700 leading-relaxed text-sm mb-3">
                                                    {evento.descripcion}
                                                </p>

                                                <div className="flex flex-col sm:flex-row sm:items-center text-gray-600 text-sm gap-2 sm:gap-6">
                                                    <span className="flex items-center">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                        {evento.hora}
                                                    </span>
                                                    <span className="flex items-center">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                                        {evento.lugar}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Botón */}
                                            <button className="mt-4 md:mt-0 flex-shrink-0 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 self-start md:self-center w-full md:w-auto text-center">
                                                {evento.btnTexto}
                                            </button>
                                        </div>
                                    );
                                })
                            ) : (
                                // Mensaje si no hay resultados
                                <div className="text-center py-10 bg-white rounded-xl shadow border border-gray-100">
                                    <p className="text-xl text-gray-500 mb-2">No se encontraron eventos con estos filtros.</p>
                                    <button
                                        onClick={() => { setSelectedLocation('todo'); setSelectedDateFilter('todos'); setSelectedTypes([]); }}
                                        className="text-indigo-600 font-bold hover:underline"
                                    >
                                        Limpiar filtros y ver todos
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Paginación (Visual) */}
                        {filteredEvents.length > 0 && (
                            <div className="flex justify-center items-center space-x-2 mt-8">
                                <button className="p-3 border rounded-lg text-gray-400 hover:bg-gray-100 disabled:opacity-50" disabled>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                                </button>
                                <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold">1</span>
                                <button className="p-3 border rounded-lg text-gray-500 hover:bg-gray-100 transition">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA */}
                <section className="bg-indigo-700 py-16 mt-12">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl font-extrabold text-white mb-4">¿Tienes un Evento Local? ¡Publícalo!</h2>
                        <p className="text-xl text-indigo-200 mb-8 max-w-2xl mx-auto">
                            Si eres organizador de un evento cultural, deportivo o tradicional, regístralo aquí para aparecer en el calendario oficial.
                        </p>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Events;