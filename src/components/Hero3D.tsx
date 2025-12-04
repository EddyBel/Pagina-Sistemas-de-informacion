// Hero3D.tsx
import { motion } from "motion/react";
import { BookOpen, Sparkles } from "lucide-react";

export function Hero3D({ onExplore }: { onExplore: () => void }) {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Contenido */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6 inline-block"
          >
            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
              <span className="text-blue-300 tracking-wide">
                Sistemas de Información I
              </span>
            </div>
          </motion.div>

          <h1 style={{ fontSize: "40px", color: "white" }} className="mb-6">
            Métricas para la Evaluación de Sistemas
          </h1>

          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Aprende sobre métricas del modelo de análisis y revisiones técnicas
            formales para asegurar la calidad de tus sistemas de información.
          </p>

          {/* Botones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <button
              onClick={onExplore}
              className="group px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-blue-300 group-hover:text-blue-200 transition-colors" />
                <span className="text-white">Explorar contenido</span>
              </div>
            </button>

            <button
              onClick={onExplore}
              className="group px-8 py-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border border-white/20 rounded-2xl hover:from-blue-500/30 hover:to-purple-500/30 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-purple-300 group-hover:text-purple-200 transition-colors" />
                <span className="text-white">Ir a temas</span>
              </div>
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/50 pointer-events-none" />
    </div>
  );
}
