import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { activityService } from '../../../utils/activityService';

const TouristDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'reviews'
    const [myBookings, setMyBookings] = useState([]);
    const [myReviews, setMyReviews] = useState([]);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user_info'));
        if (!storedUser || storedUser.rol !== 'turista') {
            navigate('/login');
            return;
        }
        setUser(storedUser);

        // 1. CARGAR RESERVAS
        const allBookings = JSON.parse(localStorage.getItem('acaxochitlan_bookings') || '[]');
        const userBookings = allBookings.filter(b => b.userId === storedUser.id);
        setMyBookings(userBookings.reverse()); // Más recientes primero

        // 2. CARGAR RESEÑAS (CORRECCIÓN DE SEGURIDAD)
        const allActivities = activityService.getAll();
        const userReviews = [];

        allActivities.forEach(act => {
            // --- VALIDACIÓN DE SEGURIDAD ---
            // Solo intentamos leer reviews si existen Y son un Array válido.
            // Esto evita el error "forEach is not a function" si hay datos corruptos.
            if (act.reviews && Array.isArray(act.reviews)) {
                act.reviews.forEach(review => {
                    if (review.userId === storedUser.id) {
                        userReviews.push({
                            ...review,
                            activityTitle: act.titulo,
                            activityId: act.id
                        });
                    }
                });
            }
        });
        setMyReviews(userReviews.reverse());

    }, [navigate]);

    if (!user) return null;

    return (
        <div className="bg-gray-50 min-h-screen font-sans flex flex-col">
            <Navbar />

            <main className="container mx-auto px-4 py-12 flex-grow">

                {/* ENCABEZADO */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8 flex flex-col md:flex-row items-center gap-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-3xl font-bold border-4 border-white shadow-md">
                        {user.nombre ? user.nombre.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Hola, {user.nombre}</h1>
                        <p className="text-gray-500 text-sm">Bienvenido a tu panel de viajero. Aquí puedes ver tus aventuras.</p>
                    </div>
                    <div className="md:ml-auto">
                        <Link to="/perfil-turista" className="text-sm font-bold text-green-600 border border-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition">
                            Editar Perfil
                        </Link>
                    </div>
                </div>

                {/* PESTAÑAS */}
                <div className="flex border-b border-gray-200 mb-8">
                    <button
                        onClick={() => setActiveTab('bookings')}
                        className={`pb-3 px-6 font-bold text-sm transition border-b-2 ${activeTab === 'bookings' ? 'border-green-600 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        Mis Reservaciones ({myBookings.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('reviews')}
                        className={`pb-3 px-6 font-bold text-sm transition border-b-2 ${activeTab === 'reviews' ? 'border-green-600 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        Mis Reseñas ({myReviews.length})
                    </button>
                </div>

                {/* CONTENIDO: RESERVAS */}
                {activeTab === 'bookings' && (
                    <div className="space-y-4">
                        {myBookings.length > 0 ? (
                            myBookings.map(booking => (
                                <div key={booking.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6 transition hover:shadow-md">
                                    <div className="flex items-center gap-4 w-full md:w-auto">
                                        <img src={booking.activityImg} alt="Actividad" className="w-16 h-16 rounded-lg object-cover bg-gray-200" />
                                        <div>
                                            <h3 className="font-bold text-gray-800 text-lg">{booking.activityTitle}</h3>
                                            <div className="flex gap-4 text-sm text-gray-500 mt-1">
                                                <span className="flex items-center"><span className="mr-1">📅</span> {booking.date}</span>
                                                <span className="flex items-center"><span className="mr-1">👥</span> {booking.pax} personas</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right w-full md:w-auto flex flex-row md:flex-col justify-between items-center md:items-end">
                                        <div className="text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-green-100">
                                            {booking.status}
                                        </div>
                                        <p className="font-extrabold text-xl text-gray-800 md:mt-2">${booking.total} MXN</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500 mb-4">Aún no tienes reservaciones.</p>
                                <Link to="/actividades" className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold shadow hover:bg-green-700 transition">
                                    Explorar Actividades
                                </Link>
                            </div>
                        )}
                    </div>
                )}

                {/* CONTENIDO: RESEÑAS */}
                {activeTab === 'reviews' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {myReviews.length > 0 ? (
                            myReviews.map((review, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                                    <div className="flex justify-between items-start mb-3">
                                        <Link to={`/actividad/${review.activityId}`} className="font-bold text-gray-800 hover:text-green-600 transition">
                                            {review.activityTitle}
                                        </Link>
                                        <span className="text-xs text-gray-400">{review.date}</span>
                                    </div>
                                    <div className="flex text-yellow-400 mb-3 text-sm">
                                        {"★".repeat(review.stars)}
                                        <span className="text-gray-300">{"★".repeat(5 - review.stars)}</span>
                                    </div>
                                    <p className="text-gray-600 text-sm italic">"{review.comment}"</p>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500">No has escrito reseñas todavía.</p>
                            </div>
                        )}
                    </div>
                )}

            </main>
            <Footer />
        </div>
    );
};

export default TouristDashboard;