const DB_KEY = 'acaxochitlan_blog_db';

const initialData = [
    {
        id: "1",
        titulo: "Los 5 tips clave para hacer senderismo seguro",
        categoria: "Aventura",
        fecha: "2025-11-20",
        autor: { nombre: "Ricardo Méndez", foto: "https://randomuser.me/api/portraits/men/32.jpg" },
        img: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop",
        contenido: "Desde el equipo básico hasta cómo interactuar con la fauna local..."
    },
    {
        id: "2",
        titulo: "La historia detrás del bordado Tenango",
        categoria: "Cultura y Tradición",
        fecha: "2025-11-10",
        autor: { nombre: "María Elena", foto: "https://randomuser.me/api/portraits/women/44.jpg" },
        img: "https://mundobordado.com/wp-content/uploads/2024/10/Bordado-Tenango2-300x300.webp",
        contenido: "Entrevista con artesanos locales sobre el significado de cada figura..."
    }
];

export const blogService = {
    // LEER TODOS
    getAll: () => {
        const stored = localStorage.getItem(DB_KEY);
        if (!stored) {
            localStorage.setItem(DB_KEY, JSON.stringify(initialData));
            return initialData;
        }
        return JSON.parse(stored).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    },

    // LEER UNO
    getById: (id) => {
        const posts = blogService.getAll();
        return posts.find(p => p.id.toString() === id.toString());
    },

    // CREAR
    add: (newPost) => {
        const posts = blogService.getAll();
        const postWithMeta = {
            ...newPost,
            id: Date.now().toString(),
            fecha: new Date().toISOString().split('T')[0]
        };
        posts.unshift(postWithMeta);
        localStorage.setItem(DB_KEY, JSON.stringify(posts));
        return postWithMeta;
    },

    // ACTUALIZAR (Nuevo)
    update: (id, updatedData) => {
        const posts = blogService.getAll();
        const index = posts.findIndex(p => p.id.toString() === id.toString());

        if (index !== -1) {
            posts[index] = { ...posts[index], ...updatedData };
            localStorage.setItem(DB_KEY, JSON.stringify(posts));
            return true;
        }
        return false;
    },

    // ELIMINAR (Nuevo)
    remove: (id) => {
        let posts = blogService.getAll();
        const initialLength = posts.length;
        posts = posts.filter(p => p.id.toString() !== id.toString());

        if (posts.length !== initialLength) {
            localStorage.setItem(DB_KEY, JSON.stringify(posts));
            return true;
        }
        return false;
    }
};