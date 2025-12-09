import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar'; // Asegúrate de mover tu Navbar aquí
import { Footer } from './Footer'; // Asegúrate de mover tu Footer aquí

export const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* El Navbar siempre visible */}
            <Navbar />

            {/* Outlet es el "hueco" donde se renderizan las páginas hijas (Home, Activities, etc.) */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* El Footer siempre visible */}
            <Footer />
        </div>
    );
};