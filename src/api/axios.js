import axios from 'axios';

// 💡 On crée une instance Axios personnalisée
// Au lieu de taper http://localhost:8000/api à chaque fois,
// on le configure une seule fois ici !
const api = axios.create({
  baseURL: 'http://localhost:8000/api', // ← L'adresse de notre backend Laravel
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
});

// 💡 Interceptor = un gardien qui vérifie chaque requête AVANT de l'envoyer
// Avant chaque requête, on ajoute automatiquement le token de l'utilisateur
api.interceptors.request.use((config) => {

  // On récupère le token sauvegardé dans le navigateur
  const token = localStorage.getItem('token');

  // Si le token existe, on l'ajoute dans le header de la requête
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 💡 Interceptor de réponse = vérifie chaque réponse reçue
// Si on reçoit une erreur 401 (non autorisé), on déconnecte l'utilisateur
api.interceptors.response.use(
  (response) => response, // Si tout va bien, on retourne la réponse
  (error) => {
    if (error.response?.status === 401) {
      // Token expiré ou invalide → on supprime tout et on redirige
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
