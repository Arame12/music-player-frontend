
import { useState } from 'react';
import { FaMusic, FaImage, FaUpload } from 'react-icons/fa';
import api from '../api/axios';

export default function UploadForm({ onUploadSuccess }) {
  const [title, setTitle]     = useState('');
  const [artist, setArtist]   = useState('');
  const [album, setAlbum]     = useState('');
  const [audio, setAudio]     = useState(null);
  const [cover, setCover]     = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!audio) {
      setMessage('❌ Choisis un fichier audio !');
      return;
    }

    setLoading(true);
    setMessage('');

    // 💡 FormData = façon d'envoyer des fichiers via Axios
    const formData = new FormData();
    formData.append('title', title);
    formData.append('artist', artist);
    formData.append('album', album);
    formData.append('audio_file', audio);
    if (cover) formData.append('cover_image', cover);

    try {
      await api.post('/songs', formData, {
        // 💡 Pour envoyer des fichiers, on change le Content-Type
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setMessage('✅ Chanson uploadée avec succès !');
      // Réinitialiser le formulaire
      setTitle(''); setArtist(''); setAlbum('');
      setAudio(null); setCover(null);
      // Dire à la page Home de recharger les chansons
      onUploadSuccess();

    } catch (err) {
      setMessage('❌ Erreur lors de l\'upload !');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-darker rounded-2xl p-6 border border-gray-700">
      <h3 className="text-primary font-bold text-lg mb-4">
        ➕ Ajouter une chanson
      </h3>

      <div className="flex flex-col gap-4">

        {/* Titre */}
        <input
          type="text"
          placeholder="Titre de la chanson *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-dark border border-gray-600 rounded-lg
                     px-4 py-3 text-white placeholder-gray-500
                     focus:outline-none focus:border-primary"
        />

        {/* Artiste */}
        <input
          type="text"
          placeholder="Artiste"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          className="w-full bg-dark border border-gray-600 rounded-lg
                     px-4 py-3 text-white placeholder-gray-500
                     focus:outline-none focus:border-primary"
        />

        {/* Album */}
        <input
          type="text"
          placeholder="Album"
          value={album}
          onChange={(e) => setAlbum(e.target.value)}
          className="w-full bg-dark border border-gray-600 rounded-lg
                     px-4 py-3 text-white placeholder-gray-500
                     focus:outline-none focus:border-primary"
        />

        {/* Fichier Audio */}
        <label className="flex items-center gap-3 bg-dark border 
                          border-dashed border-primary rounded-lg 
                          px-4 py-3 cursor-pointer hover:bg-darkest
                          transition">
          <FaMusic className="text-primary text-xl" />
          <span className="text-gray-400 text-sm">
            {audio ? audio.name : 'Choisir un fichier MP3/WAV *'}
          </span>
          <input
            type="file"
            accept=".mp3,.wav,.ogg"
            onChange={(e) => setAudio(e.target.files[0])}
            className="hidden" // 💡 Caché, on clique sur le label à la place
          />
        </label>

        {/* Image de couverture */}
        <label className="flex items-center gap-3 bg-dark border 
                          border-dashed border-gray-600 rounded-lg 
                          px-4 py-3 cursor-pointer hover:bg-darkest
                          transition">
          <FaImage className="text-gray-400 text-xl" />
          <span className="text-gray-400 text-sm">
            {cover ? cover.name : 'Image de couverture (optionnel)'}
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCover(e.target.files[0])}
            className="hidden"
          />
        </label>

        {/* Message */}
        {message && (
          <p className="text-sm text-center text-gray-300">{message}</p>
        )}

        {/* Bouton Upload */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-primary hover:bg-pink-600 disabled:opacity-50
                     text-white font-bold py-3 rounded-lg transition
                     flex items-center justify-center gap-2 cursor-pointer"
        >
          <FaUpload />
          {loading ? 'Upload en cours...' : 'Uploader la chanson'}
        </button>

      </div>
    </div>
  );
}