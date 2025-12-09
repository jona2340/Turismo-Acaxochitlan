const DB_KEY = 'acaxochitlan_users_db';

// Helper para obtener la lista actual de usuarios
const getUsers = () => {
    const usersJSON = localStorage.getItem(DB_KEY);
    return usersJSON ? JSON.parse(usersJSON) : [];
};

// Helper para guardar la lista actualizada
const saveUsers = (users) => {
    localStorage.setItem(DB_KEY, JSON.stringify(users));
};

export const authService = {
    // ... (Tus funciones anteriores register, login, getAllGuides, logout se quedan igual) ...
    // Solo asegúrate de copiar las que ya tenías y agregar estas nuevas al final del objeto:

    register: (userData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = getUsers();
                const userExists = users.find(u => u.email === userData.email);
                if (userExists) {
                    reject('Este correo electrónico ya está registrado.');
                    return;
                }
                const newUser = {
                    id: Date.now().toString(),
                    ...userData,
                    createdAt: new Date().toISOString()
                };
                users.push(newUser);
                saveUsers(users);
                resolve({ success: true, user: newUser });
            }, 1000);
        });
    },

    login: (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = getUsers();
                const user = users.find(u => u.email === email && u.password === password);
                if (user) {
                    const { password, ...userWithoutPass } = user;
                    resolve({ success: true, user: userWithoutPass, token: 'mock-jwt-token-' + user.id });
                } else {
                    reject('Credenciales incorrectas.');
                }
            }, 1000);
        });
    },

    getAllGuides: () => {
        const users = getUsers();
        return users.filter(u => u.rol === 'guia');
    },

    logout: () => {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_info');
    },

    // --- NUEVAS FUNCIONES ---

    // OBTENER UN GUÍA POR ID (Para el perfil público)
    getUserById: (id) => {
        const users = getUsers();
        return users.find(u => u.id.toString() === id.toString());
    },

    // ACTUALIZAR USUARIO (Para editar perfil)
    updateUser: (id, updatedData) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const users = getUsers();
                const index = users.findIndex(u => u.id.toString() === id.toString());

                if (index !== -1) {
                    // Actualizamos los datos
                    const updatedUser = { ...users[index], ...updatedData };
                    users[index] = updatedUser;
                    saveUsers(users);

                    // Si el usuario actualizado es el que está logueado, actualizamos la sesión también
                    const currentUser = JSON.parse(localStorage.getItem('user_info'));
                    if (currentUser && currentUser.id === id) {
                        // No guardamos la contraseña en sesión por seguridad
                        const { password, ...safeUser } = updatedUser;
                        localStorage.setItem('user_info', JSON.stringify(safeUser));
                    }

                    resolve({ success: true, user: updatedUser });
                } else {
                    reject("Usuario no encontrado");
                }
            }, 800);
        });
    }
};