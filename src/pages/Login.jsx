import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {

  // 💡 Les variables qui gardent en mémoire ce que l'utilisateur tape
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const navigate  = useNavigate(); // Pour changer de page
  const { login } = useAuth();     // Fonction login de AuthContext

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password); // Envoie à Laravel via Axios
      navigate('/');                // Redirige vers Home si succès
    } catch (err) {
      setError('Email ou mot de passe incorrect !');
    } finally {
      setLoading(false);
    }
  };

  return (
    // 💡 min-h-screen = hauteur 100% écran
    // flex items-center justify-center = centrer le contenu
    <div className="min-h-screen bg-darkest flex items-center justify-center px-4">

      <div className="bg-darker rounded-2xl p-8 w-full max-w-md shadow-2xl">

        {/* Titre */}
        <h2 className="text-primary text-3xl font-bold text-center mb-2">
          🎵 Music Player
        </h2>
        <p className="text-gray-400 text-center mb-8 text-sm">
          Connecte-toi pour écouter ta musique
        </p>

        {/* Formulaire */}
        <div className="flex flex-col gap-4">

          {/* Champ Email */}
          <div>
            {/* 💡 block = afficher sur sa propre ligne */}
            <label className="text-gray-400 text-sm block mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="ton@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              // 💡 w-full = largeur 100%
              // focus:outline-none = pas de bordure bleue au clic
              // focus:border-primary = bordure rouge au clic
              className="w-full bg-dark border border-primary rounded-lg 
                         px-4 py-3 text-white placeholder-gray-500 
                         focus:outline-none focus:border-pink-400"
            />
          </div>

          {/* Champ Mot de passe */}
          <div>
            <label className="text-gray-400 text-sm block mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-dark border border-primary rounded-lg 
                         px-4 py-3 text-white placeholder-gray-500 
                         focus:outline-none focus:border-pink-400"
            />
          </div>

          {/* Message d'erreur */}
          {/* 💡 Le && veut dire : affiche seulement si error existe */}
          {error && (
            <p className="text-red-400 text-sm text-center">
              ❌ {error}
            </p>
          )}

          {/* Bouton connexion */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            // 💡 disabled:opacity-50 = bouton transparent si désactivé
            // hover:bg-pink-600 = couleur change au survol
            // transition = animation douce
            className="w-full bg-primary hover:bg-pink-600 
                       disabled:opacity-50 text-white font-bold 
                       py-3 rounded-lg transition mt-2 cursor-pointer"
          >
            {loading ? '⏳ Connexion...' : 'Se connecter'}
          </button>

          {/* Lien inscription */}
          <p className="text-gray-400 text-sm text-center">
            Pas encore de compte ?{' '}
            <Link
              to="/register"
              className="text-primary font-bold hover:text-pink-400"
            >
              S'inscrire
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}