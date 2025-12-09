import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
// Asegúrate de que estas rutas coincidan con tu estructura
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { activityService } from '../../../utils/activityService';

const ActivityDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activity, setActivity] = useState(null);
    const [user, setUser] = useState(null);

    // Estados para los formularios
    const [reservation, setReservation] = useState({ date: '', pax: 1 });
    const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

    // 1. CARGAR DATOS AL INICIAR
    useEffect(() => {
        // A. Cargar Usuario Logueado
        const storedUser = localStorage.getItem('user_info');
        if (storedUser) setUser(JSON.parse(storedUser));

        // B. Cargar Actividad desde el Servicio
        const found = activityService.getById(id);
        if (found) {
            setActivity({
                ...found,
                // Validaciones de seguridad para evitar errores con datos antiguos
                itinerario: Array.isArray(found.itinerario) ? found.itinerario : [],
                incluye: Array.isArray(found.incluye) ? found.incluye : [],
                noIncluye: Array.isArray(found.noIncluye) ? found.noIncluye : [],
                reviews: Array.isArray(found.reviews) ? found.reviews : [], // <--- CRÍTICO
                guia: found.guia || { 
                    nombre: "Guía Local Certificado", 
                    foto: "https://via.placeholder.com/150", 
                    especialidad: "Experto local", 
                    rating: 5.0,
                    userId: "admin_default"
                }
            });
        }
        window.scrollTo(0, 0);
    }, [id]);

    // --- LÓGICA DE RESERVA ---
    const handleReservation = (e) => {
        e.preventDefault();

        if (!user) {
            Swal.fire({
                icon: 'warning',
                title: 'Inicia Sesión',
                text: 'Necesitas una cuenta para realizar reservaciones.',
                confirmButtonText: 'Ir al Login',
                confirmButtonColor: '#16a34a',
                showCancelButton: true,
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) navigate('/login');
            });
            return;
        }

        const total = activity.precio * reservation.pax;

        Swal.fire({
            title: '¿Confirmar Reserva?',
            html: `
                <div class="text-left bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p><strong>Actividad:</strong> ${activity.titulo}</p>
                    <p><strong>Fecha:</strong> ${reservation.date}</p>
                    <p><strong>Personas:</strong> ${reservation.pax}</p>
                    <p class="text-xl mt-2 text-green-700 font-bold">Total: $${total} MXN</p>
                </div>
            `,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#2563eb',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, confirmar'
        }).then((result) => {
            if (result.isConfirmed) {
                const newBooking = {
                    id: Date.now(),
                    activityId: activity.id,
                    activityTitle: activity.titulo,
                    activityImg: activity.img,
                    date: reservation.date,
                    pax: reservation.pax,
                    total: total,
                    userId: user.id,
                    status: 'Confirmada',
                    bookedAt: new Date().toISOString()
                };

                // Guardar en localStorage ("Base de Datos de Reservas")
                const bookings = JSON.parse(localStorage.getItem('acaxochitlan_bookings') || '[]');
                bookings.push(newBooking);
                localStorage.setItem('acaxochitlan_bookings', JSON.stringify(bookings));

                Swal.fire('¡Reservado!', 'Tu solicitud ha sido guardada. Puedes verla en tu perfil.', 'success');
            }
        });
    };

    // --- LÓGICA DE RESEÑAS ---
    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (!newReview.comment.trim()) return;

        const reviewToAdd = {
            userId: user.id,
            user: user.nombre, // Nombre real del usuario
            userAvatar: user.foto || null, // <--- GUARDAMOS LA FOTO AQUÍ
            comment: newReview.comment,
            stars: parseInt(newReview.rating),
            date: new Date().toLocaleDateString()
        };

        // Actualizar estado local
        const updatedReviews = [...activity.reviews, reviewToAdd];
        const updatedActivity = { ...activity, reviews: updatedReviews };
        setActivity(updatedActivity);

        // Guardar en la "Base de Datos"
        activityService.update(activity.id, updatedActivity);

        Swal.fire({
            icon: 'success',
            title: '¡Gracias!',
            text: 'Tu reseña ha sido publicada.',
            timer: 1500,
            showConfirmButton: false
        });

        setNewReview({ rating: 5, comment: '' });
    };

    if (!activity) {
        return (
            <div className="min-h-screen flex flex-col bg-gray-50">
                <Navbar />
                <div className="flex-grow flex items-center justify-center">
                    <p className="text-xl text-gray-500 animate-pulse">Cargando experiencia...</p>
                </div>
                <Footer />
            </div>
        );
    }

    // Helper para colores de dificultad
    const getDifficultyClass = (diff) => {
        switch (diff) {
            case 'facil': return 'bg-green-100 text-green-800 border-green-200';
            case 'media': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'dificil': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-gray-50 font-sans antialiased min-h-screen flex flex-col">
            <Navbar />
            
            <main className="flex-grow">
                
                {/* HERO HEADER */}
                <header className="bg-green-700 text-white pt-16 pb-10 shadow-inner">
                    <div className="container mx-auto px-4">
                        
                        {/* Migas de pan */}
                        <div className="text-sm text-green-200 pt-4 pb-2 flex items-center flex-wrap">
                            <Link to="/" className="hover:text-white transition duration-200">Inicio</Link>
                            <span className="mx-2">/</span>
                            <Link to="/actividades" className="hover:text-white transition duration-200">Actividades</Link>
                            <span className="mx-2">/</span>
                            <span className="font-medium text-white truncate max-w-[200px]">{activity.titulo}</span>
                        </div>

                        <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-4 shadow-sm leading-tight">
                            {activity.titulo}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            {/* Rating */}
                            <div className="flex items-center bg-green-800/50 px-3 py-1 rounded-lg backdrop-blur-sm border border-green-600">
                                <span className="text-yellow-400 text-xl mr-1">★★★★★</span>
                                <span className="font-bold text-white">{activity.rating}</span>
                                <span className="text-green-200 text-sm ml-1">
                                    ({activity.reviews.length} reseñas)
                                </span>
                            </div>
                            
                            {/* Duración */}
                            {activity.duracion && (
                                <span className="text-lg text-white flex items-center gap-1 bg-green-800/50 px-3 py-1 rounded-lg border border-green-600">
                                    ⏱ {activity.duracion}
                                </span>
                            )}
                            
                            {/* Dificultad */}
                            <span className={`text-sm font-bold px-3 py-1 rounded-full uppercase tracking-wide border shadow-sm ${getDifficultyClass(activity.dificultad)}`}>
                                {activity.dificultad}
                            </span>
                        </div>

                        {/* Imagen Principal */}
                        <div className="w-full h-[400px] bg-gray-800 rounded-xl overflow-hidden shadow-2xl relative border-4 border-white/20">
                            <img 
                                src={activity.img} 
                                alt={activity.titulo} 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </header>

                <section className="container mx-auto px-4 py-12 lg:flex lg:space-x-10">
                    
                    {/* COLUMNA IZQUIERDA: INFORMACIÓN */}
                    <div className="lg:w-3/4 space-y-12">
                        
                        {/* Descripción */}
                        <div className="pt-2">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Descripción General</h2>
                            <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
                                {activity.descripcion}
                            </p>
                        </div>

                        {/* Tarjeta del Guía */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center gap-6 transition hover:shadow-md">
                            <img 
                                src={activity.guia.foto} 
                                alt={activity.guia.nombre} 
                                className="w-24 h-24 rounded-full object-cover border-4 border-green-100 shadow-md"
                            />
                            <div className="text-center sm:text-left">
                                <p className="text-sm text-gray-500 uppercase tracking-wide font-bold mb-1">Actividad organizada por</p>
                                <h3 className="text-2xl font-bold text-gray-900">{activity.guia.nombre}</h3>
                                <p className="text-green-600 font-medium">{activity.guia.especialidad}</p>
                                <div className="mt-2 flex items-center justify-center sm:justify-start gap-1">
                                    <span className="text-yellow-500">★★★★★</span>
                                    <span className="text-xs text-gray-400">Guía Verificado</span>
                                </div>
                            </div>
                            <div className="sm:ml-auto">
                                <Link 
                                    to={`/guia/${activity.guia.userId}`} 
                                    className="inline-block bg-white text-green-600 border border-green-600 px-6 py-2 rounded-full font-bold hover:bg-green-50 transition transform hover:-translate-y-0.5"
                                >
                                    Ver Perfil
                                </Link>
                            </div>
                        </div>

                        {/* Itinerario */}
                        {activity.itinerario.length > 0 && (
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">Itinerario</h2>
                                <div className="space-y-0">
                                    {activity.itinerario.map((item, index) => (
                                        <div key={index} className="flex gap-4 relative pb-8 last:pb-0">
                                            <div className="flex flex-col items-center">
                                                <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold z-10 text-sm">
                                                    {index + 1}
                                                </div>
                                                {index !== activity.itinerario.length - 1 && (
                                                    <div className="w-0.5 h-full bg-green-200 absolute top-8"></div>
                                                )}
                                            </div>
                                            <p className="text-gray-700 mt-1">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Incluye / No Incluye */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                                <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
                                    <span className="mr-2">✅</span> El Tour Incluye
                                </h3>
                                <ul className="space-y-2">
                                    {activity.incluye.map((inc, i) => (
                                        <li key={i} className="flex items-start text-gray-700 text-sm">
                                            <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                            {inc}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                                <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center">
                                    <span className="mr-2">❌</span> No Incluye
                                </h3>
                                <ul className="space-y-2">
                                    {activity.noIncluye.map((exc, i) => (
                                        <li key={i} className="flex items-start text-gray-700 text-sm">
                                            <svg className="w-5 h-5 text-red-400 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                            {exc}
                                        </li>
                                    ))}
                                    <li className="flex items-start text-gray-700 text-sm">
                                        <svg className="w-5 h-5 text-red-400 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                        Propinas y gastos personales
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* --- SECCIÓN DE RESEÑAS --- */}
                        <div className="border-t pt-10 mt-10">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Opiniones de Turistas</h2>
                            
                            <div className="space-y-6 mb-10">
                                {Array.isArray(activity.reviews) && activity.reviews.length > 0 ? (
                                    activity.reviews.map((rev, idx) => (
                                        <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                                            <div className="flex justify-between items-center mb-2">
                                                <div className="flex items-center gap-2">
                                                    
                                                    {/* --- FOTO DE PERFIL EN RESEÑAS --- */}
                                                    {rev.userAvatar ? (
                                                        <img 
                                                            src={rev.userAvatar} 
                                                            alt={rev.user} 
                                                            className="w-8 h-8 rounded-full object-cover border border-gray-200"
                                                        />
                                                    ) : (
                                                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                                                            {rev.user ? rev.user.charAt(0) : 'U'}
                                                        </div>
                                                    )}
                                                    {/* ---------------------------------- */}

                                                    <span className="font-bold text-gray-800">{rev.user}</span>
                                                    {rev.date && <span className="text-xs text-gray-400 ml-2">{rev.date}</span>}
                                                </div>
                                                <span className="text-yellow-500 text-sm font-bold">
                                                    {"★".repeat(rev.stars)}
                                                    <span className="text-gray-300">{"★".repeat(5 - rev.stars)}</span>
                                                </span>
                                            </div>
                                            <p className="text-gray-600 italic">"{rev.comment}"</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 italic">Sé el primero en calificar esta actividad.</p>
                                )}
                            </div>

                            {/* Formulario de Reseña */}
                            {user ? (
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <h3 className="text-lg font-bold text-gray-800 mb-4">Dejar una Reseña</h3>
                                    <form onSubmit={handleReviewSubmit}>
                                        <div className="mb-4">
                                            <label className="block text-sm text-gray-600 mb-1">Calificación</label>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <button 
                                                        key={star} 
                                                        type="button"
                                                        onClick={() => setNewReview({ ...newReview, rating: star })}
                                                        className={`text-2xl transition ${star <= newReview.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                                    >
                                                        ★
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <label className="block text-sm text-gray-600 mb-1">Comentario</label>
                                            <textarea 
                                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                                rows="3"
                                                placeholder="Cuéntanos qué te pareció..."
                                                value={newReview.comment}
                                                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                                                required
                                            ></textarea>
                                        </div>
                                        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition">
                                            Publicar Opinión
                                        </button>
                                    </form>
                                </div>
                            ) : (
                                <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-100">
                                    <p className="text-blue-800">
                                        <Link to="/login" className="font-bold underline">Inicia Sesión</Link> para dejar tu opinión.
                                    </p>
                                </div>
                            )}
                        </div>

                    </div>

                    <aside className="lg:w-1/4 mt-10 lg:mt-0">
                        <div className="sticky top-24 bg-white p-6 rounded-xl shadow-2xl border border-gray-200">
                            <p className="text-gray-500 mb-1 text-sm font-medium">Precio por persona desde</p>
                            <div className="mb-6 flex items-baseline">
                                <span className="text-4xl font-extrabold text-green-700">${activity.precio}</span>
                                <span className="text-gray-500 ml-1">MXN</span>
                            </div>

                            <form className="space-y-4" onSubmit={handleReservation}>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">📅 Fecha</label>
                                    <input 
                                        type="date" 
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" 
                                        required 
                                        value={reservation.date}
                                        onChange={(e) => setReservation({ ...reservation, date: e.target.value })}
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">👥 Personas</label>
                                    <input 
                                        type="number" min="1" max="15" 
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none" 
                                        required 
                                        value={reservation.pax}
                                        onChange={(e) => setReservation({ ...reservation, pax: e.target.value })}
                                    />
                                </div>

                                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-300 shadow-lg transform active:scale-95">
                                    Solicitar Reserva
                                </button>

                                <p className="text-xs text-center text-gray-400 mt-2">
                                    No se te cobrará nada todavía.
                                </p>
                            </form>
                        </div>
                    </aside>

                </section>
            </main>
            <Footer />
        </div>
    );
};

export default ActivityDetail;