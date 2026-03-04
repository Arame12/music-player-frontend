
import { FaMusic, FaTrash, FaPlay } from 'react-icons/fa';
import { motion } from 'framer-motion';
import api from '../api/axios';

export default function SongList({ songs, currentIndex, onSelect, onDelete }) {

  const handleDelete = async (songId, e) => {
    e.stopPropagation(); // 💡 Empêche le clic de se propager au parent

    if (window.confirm('Supprimer cette chanson ?')) {
      try {
        await api.delete(`/songs/${songId}`);
        onDelete(); // Recharger la liste
      } catch (err) {
        console.log('Erreur suppression:', err);
      }
    }
  };

  if (!songs.length) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Aucune chanson dans ta bibliothèque</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {songs.map((song, index) => (
        <motion.div
          key={song.id}
          // 💡 Animation d'apparition pour chaque chanson
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onSelect(index)}
          className={`flex items-center gap-3 p-3 rounded-xl 
                     cursor-pointer transition
                     ${index === currentIndex
                       ? 'bg-primary bg-opacity-20 border border-primary'
                       : 'bg-darker hover:bg-dark border border-transparent'
                     }`}
        >
          {/* Image ou icône */}
          <div className="w-12 h-12 rounded-lg overflow-hidden 
                          bg-dark flex items-center justify-center flex-shrink-0">
            {song.cover_url ? (
              <img
                src={song.cover_url}
                alt={song.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <FaMusic className="text-primary text-xl" />
            )}
          </div>

          {/* Infos */}
          <div className="flex-1 min-w-0">
            <p className={`font-semibold truncate text-sm
                          ${index === currentIndex
                            ? 'text-primary'
                            : 'text-white'}`}>
              {song.title}
            </p>
            <p className="text-gray-400 text-xs truncate">
              {song.artist || 'Artiste inconnu'}
            </p>
          </div>

          {/* Icône lecture en cours */}
          {index === currentIndex && (
            <FaPlay className="text-primary text-xs flex-shrink-0" />
          )}

          {/* Bouton supprimer */}
          <button
            onClick={(e) => handleDelete(song.id, e)}
            className="text-gray-600 hover:text-red-400 transition
                       flex-shrink-0 cursor-pointer"
          >
            <FaTrash className="text-sm" />
          </button>

        </motion.div>
      ))}
    </div>
  );
}