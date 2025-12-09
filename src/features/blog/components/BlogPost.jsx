import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';
import { blogService } from '../../../utils/blogService'; // <--- IMPORTAR SERVICIO

const BlogPost = () => {
    const { id } = useParams(); 
    const [post, setPost] = useState(null);

    // 🔥 SOLUCIÓN: Obtener todos los posts
    const allPosts = blogService.getAll();

    useEffect(() => {
        const found = blogService.getById(id);
        if (found) {
            setPost(found);
        }
        window.scrollTo(0, 0);
    }, [id]);


    // EFECTO: BUSCAR EL ARTÍCULO
    useEffect(() => {
        const found = blogService.getById(id);
        if (found) {
            setPost(found);
        }
        window.scrollTo(0, 0); // Ir arriba al cargar
    }, [id]);

    if (!post) {
        return (
            <div className="min-h-screen flex flex-col bg-gray-50">
                <Navbar />
                <div className="flex-grow flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-xl text-gray-500">Cargando historia...</p>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="bg-gray-50 font-sans antialiased min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow">

                {/* HEADER / PORTADA CON IMAGEN GRANDE */}
                <div className="relative h-[60vh] w-full bg-gray-900">
                    <img
                        src={post.img}
                        alt={post.titulo}
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end container mx-auto px-4 pb-12">
                        <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase w-fit mb-4 shadow-sm">
                            {post.categoria}
                        </span>
                        <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-4 leading-tight max-w-4xl shadow-sm">
                            {post.titulo}
                        </h1>

                        <div className="flex items-center text-gray-200 text-sm gap-6">
                            <div className="flex items-center">
                                {/* Lógica para mostrar foto del autor o inicial */}
                                {post.autor?.foto ? (
                                    <img
                                        src={post.autor.foto}
                                        alt="autor"
                                        className="w-10 h-10 rounded-full mr-3 object-cover border-2 border-white shadow-md"
                                    />
                                ) : (
                                    <div className="w-10 h-10 rounded-full bg-gray-500 mr-3 flex items-center justify-center border-2 border-white shadow-md">
                                        <span className="text-sm font-bold text-white uppercase">
                                            {post.autor?.nombre ? post.autor.nombre.charAt(0) : "A"}
                                        </span>
                                    </div>
                                )}
                                <span className="font-semibold text-white drop-shadow-md">
                                    Por {post.autor?.nombre || "Autor Desconocido"}
                                </span>
                            </div>
                            <span className="flex items-center drop-shadow-md">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                {post.fecha}
                            </span>
                        </div>
                    </div>
                </div>

                {/* CONTENIDO DEL ARTÍCULO */}
                <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">

                    <article className="lg:w-2/3 bg-white p-8 md:p-12 rounded-xl shadow-lg border border-gray-100">
                        {/* Renderizamos el contenido preservando los saltos de línea. 
                            'whitespace-pre-wrap' es clave para que lo que escribiste en el textarea se vea bien.
                        */}
                        <div className="prose prose-lg prose-green max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap font-serif">
                            {post.contenido}
                        </div>

                        <div className="mt-12 pt-8 border-t border-gray-100">
                            <Link to="/blog" className="inline-flex items-center text-green-600 font-bold hover:underline transition group">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                                Volver a Historias
                            </Link>
                        </div>
                    </article>

                    {/* SIDEBAR */}
                    <aside className="lg:w-1/3 space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-24">
                            <h3 className="font-bold text-gray-800 text-xl mb-6">Otros artículos</h3>
                            <ul className="space-y-4">
                                {allPosts.filter(p => p.id !== post.id).slice(0, 3).map(related => (
                                    <li key={related.id} className="group">
                                        <Link to={`/blog/${related.id}`} className="flex gap-4 items-start">
                                            <img src={related.img} alt={related.titulo} className="w-20 h-20 object-cover rounded-lg flex-shrink-0 group-hover:opacity-80 transition" />
                                            <div>
                                                <h4 className="text-sm font-bold text-gray-900 group-hover:text-green-600 transition line-clamp-2">
                                                    {related.titulo}
                                                </h4>
                                                <span className="text-xs text-gray-500 mt-1 block">{related.fecha}</span>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>


                </div>

            </main>
            <Footer />
        </div>
    );
};

export default BlogPost;
