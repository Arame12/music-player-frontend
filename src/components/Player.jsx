
import { useState, useRef, useEffect } from 'react';
import { FaPlay, FaPause, FaStepForward, 
         FaStepBackward, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Cassette from './Cassette';

export default function Player({ songs }) {
  // 💡 Toutes les variables de mémoire du lecteur
  const [currentIndex, setCurrentIndex] = useState(0);  // Chanson actuelle
  const [isPlaying, setIsPlaying]       = useState(false); // En lecture ?
  const [currentTime, setCurrentTime]   = useState(0);  // Temps actuel
  const [duration, setDuration]         = useState(0);  // Durée totale
  const [volume, setVolume]             = useState(1);  // Volume (0 à 1)
  const [isMuted, setIsMuted]           = useState(false); // Muet ?

  // 💡 useRef = accès direct à l'élément audio HTML
  // C'est comme document.getElementById mais en React !
  const audioRef = useRef(null);

  // La chanson actuellement sélectionnée
  const currentSong = songs[currentIndex];

  // 💡 Quand on change de chanson, on recharge l'audio
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentIndex]);

  // Play ou Pause
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Chanson suivante
  const nextSong = () => {
    // 💡 % songs.length = revenir au début quand on arrive à la fin
    setCurrentIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(true);
  };

  // Chanson précédente
  const prevSong = () => {
    setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  // Mise à jour du temps pendant la lecture
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  // Quand les métadonnées sont chargées (durée disponible)
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  // Quand l'utilisateur déplace la barre de progression
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Contrôle du volume
  const handleVolume = (e) => {
    const vol = parseFloat(e.target.value);
    audioRef.current.volume = vol;
    setVolume(vol);
    setIsMuted(vol === 0);
  };

  // Muet / Son
  const toggleMute = () => {
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // 💡 Convertir les secondes en format mm:ss
  // Exemple : 125 secondes → "2:05"
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  // Si pas de chansons, afficher un message
  if (!songs.length) {
    return (
      <div className="bg-darker rounded-2xl p-8 text-center">
        <p className="text-gray-400 text-lg">
          🎵 Aucune chanson disponible
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Upload une chanson pour commencer !
        </p>
      </div>
    );
  }

  return (
    <div className="bg-darker rounded-2xl p-6 shadow-2xl
                    border border-gray-700 w-full max-w-md mx-auto">

      {/* Cassette animée */}
      <Cassette
        isPlaying={isPlaying}
        coverImage={currentSong?.cover_url}
      />

      {/* Infos de la chanson */}
      <motion.div
        // 💡 Animation quand on change de chanson
        key={currentIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h2 className="text-white text-xl font-bold truncate">
          {currentSong?.title || 'Titre inconnu'}
        </h2>
        <p className="text-gray-400 text-sm mt-1">
          {currentSong?.artist || 'Artiste inconnu'}
        </p>
      </motion.div>

      {/* Élément audio HTML (invisible) */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={nextSong}
      >
        <source src={currentSong?.audio_url} />
      </audio>

      {/* Barre de progression */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-gray-400 text-xs w-8">
          {formatTime(currentTime)}
        </span>
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="flex-1 h-1 accent-primary cursor-pointer"
        />
        <span className="text-gray-400 text-xs w-8">
          {formatTime(duration)}
        </span>
      </div>

      {/* Boutons de contrôle */}
      <div className="flex items-center justify-center gap-6 mb-6">

        {/* Précédent */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={prevSong}
          className="text-gray-400 hover:text-white text-xl
                     transition cursor-pointer"
        >
          <FaStepBackward />
        </motion.button>

        {/* Play / Pause */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
          onClick={togglePlay}
          className="bg-primary hover:bg-pink-600 text-white 
                     rounded-full w-14 h-14 flex items-center 
                     justify-center text-xl transition shadow-lg
                     cursor-pointer"
        >
          {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
        </motion.button>

        {/* Suivant */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={nextSong}
          className="text-gray-400 hover:text-white text-xl
                     transition cursor-pointer"
        >
          <FaStepForward />
        </motion.button>

      </div>

      {/* Contrôle du volume */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMute}
          className="text-gray-400 hover:text-white transition cursor-pointer"
        >
          {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={handleVolume}
          className="flex-1 h-1 accent-primary cursor-pointer"
        />
      </div>

    </div>
  );
}