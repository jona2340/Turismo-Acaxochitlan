import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { blogService } from '../../../utils/blogService';

const ManageBlog = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = () => {
        const data = blogService.getAll();
        setPosts(data);
        setIsLoading(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta historia?')) {
            blogService.remove(id);
            loadPosts();
            alert('Historia eliminada correctamente.');
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen font-sans flex flex-col">
            <Navbar />

            <main className="container mx-auto px-4 py-12 flex-grow">

                {/* ENCABEZADO */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Gestionar Mi Blog</h1>
                        <p className="text-gray-600 text-sm mt-1">Comparte tus experiencias o edita las existentes.</p>
                    </div>

                    <Link
                        to="/escribir-blog"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition transform hover:scale-105 flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                        Nueva Historia
                    </Link>
                </div>

                {/* LISTA DE POSTS */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">

                    {posts.length === 0 ? (
                        <div className="p-12 text-center text-gray-500">
                            <p className="text-lg">Aún no has escrito ninguna historia.</p>
                            <p className="text-sm">¡Anímate a compartir tu experiencia!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                                        <th className="p-4">Portada</th>
                                        <th className="p-4">Título</th>
                                        <th className="p-4">Categoría</th>
                                        <th className="p-4">Fecha</th>
                                        <th className="p-4 text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {posts.map((post) => (
                                        <tr key={post.id} className="hover:bg-gray-50 transition">
                                            <td className="p-4">
                                                <img src={post.img} alt={post.titulo} className="w-16 h-12 object-cover rounded shadow-sm" />
                                            </td>
                                            <td className="p-4 font-bold text-gray-800 max-w-xs truncate">
                                                {post.titulo}
                                            </td>
                                            <td className="p-4">
                                                <span className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs uppercase font-bold border border-green-100">
                                                    {post.categoria}
                                                </span>
                                            </td>
                                            <td className="p-4 text-gray-500 text-sm">
                                                {post.fecha}
                                            </td>
                                            <td className="p-4 text-right space-x-2">
                                                {/* Editar */}
                                                <Link
                                                    to={`/escribir-blog/${post.id}`}
                                                    className="inline-block p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                    title="Editar"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                </Link>
                                                {/* Eliminar */}
                                                <button
                                                    onClick={() => handleDelete(post.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                                    title="Eliminar"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ManageBlog;