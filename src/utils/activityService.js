const DB_KEY = 'acaxochitlan_activities_db';

const initialData = [
  {
    id: 1,
    titulo: "Senderismo a Cascadas",
    categoria: "aventura",
    dificultad: "media",
    duracion: "4 horas",
    precio: 250,
    rating: 4.5,
    reviews: [], // ARRAY VACÍO IMPORTANTE
    img: "https://hidalgo.travel/wp-content/uploads/2025/06/casacadametzquititlan.jpg",
    descripcion: "Explora los senderos ocultos de Acaxochitlán.",
    itinerario: ["08:00 AM - Encuentro", "12:30 PM - Regreso"],
    incluye: ["Transporte", "Guía"],
    noIncluye: ["Propinas"]
  },
  {
    id: 2,
    titulo: "Paseo en Lancha Presa",
    categoria: "aventura",
    dificultad: "facil",
    duracion: "1 hora",
    precio: 150,
    rating: 5.0,
    reviews: [], // ARRAY VACÍO IMPORTANTE
    img: "https://hidalgo.travel/wp-content/uploads/2025/07/presa-cedral.jpg",
    descripcion: "Un relajante recorrido por las aguas tranquilas.",
    itinerario: ["10:00 AM - Recepción", "11:30 AM - Fin"],
    incluye: ["Chaleco", "Seguro"],
    noIncluye: ["Transporte"]
  }
];

export const activityService = {
  getAll: () => {
    const stored = localStorage.getItem(DB_KEY);
    if (!stored) {
      localStorage.setItem(DB_KEY, JSON.stringify(initialData));
      return initialData;
    }
    return JSON.parse(stored);
  },

  getById: (id) => {
    const activities = activityService.getAll();
    return activities.find(a => a.id.toString() === id.toString());
  },

  add: (newActivity) => {
    const activities = activityService.getAll();
    const activityWithId = {
      ...newActivity,
      id: Date.now(), 
      rating: 0,
      reviews: [] // SIEMPRE INICIAR COMO ARRAY
    };
    activities.push(activityWithId);
    localStorage.setItem(DB_KEY, JSON.stringify(activities));
    return activityWithId;
  },

  // ESTA FUNCIÓN ES LA QUE DABA ERROR "is not a function" SI FALTABA
  update: (id, updatedData) => {
    const activities = activityService.getAll();
    const index = activities.findIndex(a => a.id.toString() === id.toString());
    
    if (index !== -1) {
      activities[index] = { ...activities[index], ...updatedData };
      localStorage.setItem(DB_KEY, JSON.stringify(activities));
      return true;
    }
    return false;
  },

  remove: (id) => {
    let activities = activityService.getAll();
    const initialLength = activities.length;
    activities = activities.filter(a => a.id.toString() !== id.toString());
    
    if (activities.length !== initialLength) {
      localStorage.setItem(DB_KEY, JSON.stringify(activities));
      return true;
    }
    return false;
  }
};