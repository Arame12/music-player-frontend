import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {

  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const navigate    = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError('Erreur lors de l\'inscription !');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-darkest flex items-center justify-center px-4">

      <div className="bg-darker rounded-2xl p-8 w-full max-w-md shadow-2xl">

        <h2 className="text-primary text-3xl font-bold text-center mb-2">
          🎵 Créer un compte
        </h2>
        <p className="text-gray-400 text-center mb-8 text-sm">
          Rejoins Music Player !
        </p>

        <div className="flex flex-col gap-4">

          {/* Nom */}
          <div>
            <label className="text-gray-400 text-sm block mb-1">
              Nom complet
            </label>
            <input
              type="text"
              placeholder="Ton nom"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-dark border border-primary rounded-lg 
                         px-4 py-3 text-white placeholder-gray-500 
                         focus:outline-none focus:border-pink-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-400 text-sm block mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="ton@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-dark border border-primary rounded-lg 
                         px-4 py-3 text-white placeholder-gray-500 
                         focus:outline-none focus:border-pink-400"
            />
          </div>

          {/* Mot de passe */}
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

          {error && (
            <p className="text-red-400 text-sm text-center">❌ {error}</p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-primary hover:bg-pink-600 
                       disabled:opacity-50 text-white font-bold 
                       py-3 rounded-lg transition mt-2 cursor-pointer"
          >
            {loading ? '⏳ Inscription...' : "S'inscrire"}
          </button>

          <p className="text-gray-400 text-sm text-center">
            Déjà un compte ?{' '}
            <Link
              to="/login"
              className="text-primary font-bold hover:text-pink-400"
            >
              Se connecter
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}