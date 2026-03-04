
import { motion } from 'framer-motion';

// 💡 isPlaying = true si la musique joue, false si elle est en pause
// Ce composant reçoit cette information depuis le Player
export default function Cassette({ isPlaying, coverImage }) {
  return (
    <div className="flex flex-col items-center my-6">

      {/* Corps de la cassette */}
      <div className="relative bg-darkest border-2 border-primary 
                      rounded-2xl p-6 w-72 shadow-2xl">

        {/* Bande décorative en haut */}
        <div className="absolute top-0 left-0 right-0 h-1 
                        bg-primary rounded-t-2xl"/>

        {/* Label de la cassette */}
        <div className="bg-dark rounded-xl p-3 mb-4 text-center
                        border border-gray-700">
          {coverImage ? (
            // 💡 Si image de couverture existe, on l'affiche
            <img
              src={coverImage}
              alt="cover"
              className="w-full h-24 object-cover rounded-lg"
            />
          ) : (
            // Sinon on affiche un texte
            <div className="h-24 flex items-center justify-center">
              <p className="text-primary font-bold text-lg">
                🎵 NOW PLAYING
              </p>
            </div>
          )}
        </div>

        {/* Les deux rouleaux de la cassette */}
        <div className="flex justify-around items-center px-4">

          {/* Rouleau gauche */}
          <motion.div
            className="w-16 h-16 rounded-full border-4 border-primary
                       bg-darkest flex items-center justify-center"
            // 💡 animate = ce qui change quand isPlaying change
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{
              duration: 2,           // 2 secondes pour un tour complet
              repeat: Infinity,      // Répéter à l'infini
              ease: 'linear'         // Vitesse constante
            }}
          >
            {/* Rayons du rouleau */}
            <div className="w-2 h-2 bg-primary rounded-full"/>
          </motion.div>

          {/* Fenêtre centrale de la cassette */}
          <div className="w-16 h-8 bg-dark border border-gray-600 
                          rounded-sm flex items-center justify-center">
            <div className="w-12 h-1 bg-gray-600 rounded"/>
          </div>

          {/* Rouleau droit */}
          <motion.div
            className="w-16 h-16 rounded-full border-4 border-primary
                       bg-darkest flex items-center justify-center"
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear'
            }}
          >
            <div className="w-2 h-2 bg-primary rounded-full"/>
          </motion.div>

        </div>

        {/* Bande décorative en bas */}
        <div className="absolute bottom-0 left-0 right-0 h-1 
                        bg-primary rounded-b-2xl"/>
      </div>
    </div>
  );
}