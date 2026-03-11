import React, { useState, useEffect } from "react";
import TopBar from "./components/layout/TopBar";
import Sidebar from "./components/layout/Sidebar";
import BottomBanner from "./components/layout/BottomBanner";
import HeroHeader from "./components/artist/HeroHeader";
import LatestRelease from "./components/artist/LatestRelease";
import TopSongs from "./components/artist/TopSongs";
import musicFile from "./assets/music.mp3";

/**
 * Componente raíz de la aplicación (Apple Music Clone).
 * Unifica todos los subcomponentes creados durante la refactorización.
 * 
 * @returns {JSX.Element} Aplicación completa renderizada.
 */
export default function AppleMusic() {
  const [volume, setVolume] = useState(70);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef(new Audio(musicFile));

  // Theme state initialized to system preference
  const [isDark, setIsDark] = useState(() => {
    // Only access window in browser environment
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true; // default fallback
  });

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    // Handler for changes
    const handleChange = (e) => setIsDark(e.matches);

    // Add listener
    mediaQuery.addEventListener('change', handleChange);

    // Cleanup
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Sync volume with audio object
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.log("Audio play error:", err));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={`${isDark ? "dark" : ""}`}>
      <div className="flex flex-col h-screen bg-white dark:bg-[#1c1c1e] text-[#111] dark:text-white overflow-hidden select-none font-apple transition-colors duration-300">

        {/* Barra superior compartida */}
        <TopBar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          volume={volume}
          setVolume={setVolume}
          isDark={isDark}
          toggleTheme={() => setIsDark(!isDark)}
          isPlaying={isPlaying}
          togglePlay={togglePlay}
        />

        {/* Contenedor divisor para Sidebar y Main */}
        <div className="flex flex-1 overflow-hidden relative">

          {/* Menú Lateral */}
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Contenido Principal (Perfil de Artista) */}
          <main className="flex-1 overflow-y-auto bg-[#f0f0f5] dark:bg-[#1a1a1c] transition-colors duration-300">

            <HeroHeader artistName="BASSYY" isPlaying={isPlaying} togglePlay={togglePlay} />

            {/* Sección Inferior: Lanzamientos y Canciones */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 p-5 md:p-8 max-w-[1600px] mx-auto">
              <LatestRelease />
              <TopSongs togglePlay={togglePlay} />
            </div>

            {/* Espaciador para scrolling cómodo */}
            <div className="h-16 w-full" />
          </main>
        </div>

        {/* Banner promocional inferior */}
        <BottomBanner />

      </div>
    </div>
  );
}