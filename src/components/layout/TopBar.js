import React from 'react';
import { Shuffle, SkipBack, Play, SkipForward, RefreshCw, Volume2, User, Sun, Moon } from 'lucide-react';

/**
 * Barra superior de navegación y controles de reproducción (TopBar).
 * 
 * @param {Object} props - Propiedades del componente.
 * @param {boolean} props.sidebarOpen - Estado que indica si la barra lateral está abierta (en móviles).
 * @param {Function} props.setSidebarOpen - Función para alternar el estado de la barra lateral.
 * @param {number|string} props.volume - Valor actual del volumen (0 a 100).
 * @param {Function} props.setVolume - Función para actualizar el nivel del volumen.
 * @returns {JSX.Element} Cabecera principal fija en la parte superior.
 */
export default function TopBar({ sidebarOpen, setSidebarOpen, volume, setVolume, isDark, toggleTheme }) {
    return (
        <header className="h-14 bg-white/95 dark:bg-[#1e1e1e]/95 backdrop-blur-md border-b border-black/5 dark:border-white/[0.08] flex items-center justify-between px-4 flex-shrink-0 z-20 sticky top-0 transition-colors duration-300">

            {/* Izquierda – Botón menú móvil y Logo */}
            <div className="flex items-center gap-3 min-w-[140px]">
                <button
                    className="md:hidden text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    aria-label="Alternar menú lateral"
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <rect y="3" width="20" height="2" rx="1" />
                        <rect y="9" width="20" height="2" rx="1" />
                        <rect y="15" width="20" height="2" rx="1" />
                    </svg>
                </button>
                <div className="flex items-center gap-1.5 cursor-pointer text-black dark:text-white transition-colors">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 1.5C5.3 1.5 1.5 5.3 1.5 10S5.3 18.5 10 18.5 18.5 14.7 18.5 10 14.7 1.5 10 1.5zm3.2 5.5l-4.5 1.3v4.4c-.3-.1-.7-.2-1.1-.2-1.1 0-2 .7-2 1.6s.9 1.6 2 1.6 2-.7 2-1.6V9.4l3.6-1V11c-.3-.1-.7-.2-1.1-.2-1.1 0-2 .7-2 1.6s.9 1.6 2 1.6 2-.7 2-1.6V7l-1 .1z" />
                    </svg>
                    <span className="font-semibold text-[16px] tracking-tight">Music</span>
                </div>
            </div>

            {/* Centro – Controles de Reproducción (Transporte) */}
            <div className="flex items-center gap-4 md:gap-6 text-black dark:text-white transition-colors">
                <Shuffle size={16} className="text-black/40 dark:text-white/40 hover:text-black/80 dark:hover:text-white/80 cursor-pointer hidden sm:block transition-colors" />
                <SkipBack size={18} fill="currentColor" className="text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white cursor-pointer transition-colors" />

                <button
                    className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    aria-label="Reproducir"
                >
                    <Play size={18} fill="currentColor" className="ml-1" />
                </button>

                <SkipForward size={18} fill="currentColor" className="text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white cursor-pointer transition-colors" />
                <RefreshCw size={15} className="text-black/40 dark:text-white/40 hover:text-black/80 dark:hover:text-white/80 cursor-pointer hidden sm:block transition-colors" />
            </div>

            {/* Derecha – Control de Volumen y Botón de Usuario */}
            <div className="flex items-center gap-3 md:gap-4 min-w-[140px] justify-end">
                <div className="hidden lg:flex items-center gap-2 group">
                    <Volume2 size={16} className="text-black/40 dark:text-white/40 group-hover:text-black/70 dark:group-hover:text-white/70 transition-colors" />
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={volume}
                        onChange={e => setVolume(e.target.value)}
                        className="w-20 lg:w-24 accent-[#fa2d48] dark:accent-white cursor-pointer opacity-80 hover:opacity-100 transition-opacity h-1.5 rounded-lg appearance-none bg-black/10 dark:bg-white/20"
                        aria-label="Volumen"
                    />
                </div>

                <div className="w-px h-5 bg-black/10 dark:bg-white/20 hidden md:block mx-1 transition-colors" />

                {/* Switcher de Tema */}
                <button
                    onClick={toggleTheme}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-black/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer mr-1"
                    aria-label="Alternar tema"
                >
                    {isDark ? <Sun size={17} /> : <Moon size={17} />}
                </button>

                <button
                    className="flex items-center gap-1.5 bg-[#e02020] hover:bg-[#fa2d48] text-white text-[12px] md:text-[13px] font-semibold px-3 py-1.5 md:py-2 rounded-md transition-colors shadow-sm cursor-pointer"
                >
                    <User size={14} className="sm:hidden" />
                    <span className="hidden sm:inline">Iniciar sesión</span>
                </button>
            </div>
        </header>
    );
}
