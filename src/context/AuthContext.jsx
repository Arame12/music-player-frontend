import { createContext, useState, useContext } from 'react';
import api from '../api/axios';

// 💡 Étape 1 : Créer le contexte (la boîte qui contient les infos)
const AuthContext = createContext();

// 💡 Étape 2 : Créer le Provider (celui qui distribue les infos)
// Tous les composants à l'intérieur du Provider peuvent accéder aux infos
export function AuthProvider({ children }) {

  // 💡 useState = mémoire du composant
  // On essaie de récupérer l'utilisateur déjà sauvegardé dans le navigateur
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );

  // 💡 Fonction de connexion
  const login = async (email, password) => {
    const response = await api.post('/login', { email, password });

    // Sauvegarder le token et l'utilisateur dans le navigateur
    // 💡 localStorage = mémoire permanente du navigateur
    // Même si tu fermes l'onglet, les données restent !
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));

    setUser(response.data.user);
    return response.data;
  };

  // 💡 Fonction d'inscription
  const register = async (name, email, password) => {
    const response = await api.post('/register', {
      name,
      email,
      password,
      password_confirmation: password
    });

    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));

    setUser(response.data.user);
    return response.data;
  };

  // 💡 Fonction de déconnexion
  const logout = async () => {
    try {
      await api.post('/logout'); // Dire à Laravel de supprimer le token
    } catch (error) {
      console.log('Erreur logout:', error);
    }

    // Supprimer les données du navigateur
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  // 💡 On met à disposition : user, login, register, logout
  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 💡 Hook personnalisé pour utiliser le context facilement
// Au lieu de écrire useContext(AuthContext) partout,
// on écrit juste useAuth() !
export const useAuth = () => useContext(AuthContext);