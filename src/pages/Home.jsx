import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Player from '../components/Player';
import UploadForm from '../components/UploadForm';
import SongList from '../components/SongList';

export default function Home() {
  const [songs, setSongs]           = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showUpload, setShowUpload] = useState(false);
  const [loading, setLoading]       = useState(true);

  const { user, logout } = useAuth();

  // Charger les chansons depuis Laravel
  const loadSongs = async () => {
    try {
      const response = await api.get('/songs');
      setSongs(response.data);
    } catch (err) {
      console.log('Erreur chargement:', err);
    } finally {
      setLoading(false);
    }
  };

  // 💡 Charger les chansons au démarrage de la page
  useEffect(() => {
    loadSongs();
  }, []);

  return (
    <div className="min-h-screen bg-darkest">

      {/* Navbar */}
      <nav className="bg-darker border-b border-gray-700 px-4 py-3
                      flex items-center justify-between">
        <h1 className="text-primary font-bold text-xl">🎵 Music Player</h1>

        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm">
            👤 {user?.name}
          </span>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-gray-400 
                       hover:text-primary transition text-sm cursor-pointer"
          >
            <FaSignOutAlt />
            <span className="hidden sm:block">Déconnexion</span>
          </button>
        </div>
      </nav>

      {/* Contenu principal */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Colonne gauche : Lecteur */}
          <div className="flex flex-col gap-4">

            {/* Lecteur audio */}
            {loading ? (
              <div className="bg-darker rounded-2xl p-8 text-center">
                <p className="text-gray-400">⏳ Chargement...</p>
              </div>
            ) : (
              <Player
                songs={songs}
                currentIndex={currentIndex}
                onIndexChange={setCurrentIndex}
              />
            )}

            {/* Bouton Upload */}
            <button
              onClick={() => setShowUpload(!showUpload)}
              className="flex items-center justify-center gap-2
                         bg-primary hover:bg-pink-600 text-white
                         font-bold py-3 rounded-xl transition cursor-pointer"
            >
              {showUpload ? <FaTimes /> : <FaPlus />}
              {showUpload ? 'Fermer' : 'Ajouter une chanson'}
            </button>

            {/* Formulaire d'upload */}
            {showUpload && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <UploadForm onUploadSuccess={() => {
                  loadSongs();
                  setShowUpload(false);
                }} />
              </motion.div>
            )}

          </div>

          {/* Colonne droite : Liste des chansons */}
          <div className="bg-darker rounded-2xl p-4 border border-gray-700">
            <h2 className="text-white font-bold text-lg mb-4">
              📂 Ma bibliothèque
              <span className="text-gray-400 text-sm font-normal ml-2">
                ({songs.length} chansons)
              </span>
            </h2>

            <SongList
              songs={songs}
              currentIndex={currentIndex}
              onSelect={setCurrentIndex}
              onDelete={loadSongs}
            />
          </div>

        </div>
      </div>
    </div>
  );
}