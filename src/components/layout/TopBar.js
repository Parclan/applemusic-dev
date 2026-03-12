import React from 'react';
import logoLight from '../../assets/music-white.png';
import logoDark from '../../assets/music-dark.png';
import { Sun, Moon, User } from 'lucide-react';

/**
 * Barra superior de navegación y controles de reproducción (TopBar).
 * 
 * @param {Object} props - Propiedades del componente.
 * @param {boolean} props.sidebarOpen - Estado que indica si la barra lateral está abierta (en móviles).
 * @param {Function} props.setSidebarOpen - Función para alternar el estado de la barra lateral.
 * @returns {JSX.Element} Cabecera principal fija en la parte superior.
 */
export default function TopBar({ sidebarOpen, setSidebarOpen, isDark, toggleTheme }) {
    return (
        <header className="font-apple h-14 bg-white/95 dark:bg-[#1e1e1e]/95 backdrop-blur-md border-b border-black/5 dark:border-white/[0.08] flex items-center justify-between px-4 flex-shrink-0 z-50 fixed top-0 left-0 right-0 w-full transition-colors duration-300">

            {/* Izquierda – Botón menú móvil y Logo */}
            <div className="flex items-center gap-3 min-w-[120px] md:min-w-[140px]">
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
                    <img src={isDark ? logoLight : logoDark} alt="Music" width={100} height={100} className='p-2' />
                </div>
            </div>

            {/* Derecha – Control de Volumen y Botón de Usuario */}
            <div className="flex items-center gap-3 md:gap-4 min-w-[140px] justify-end">

                <button
                    onClick={toggleTheme}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-black/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer mr-1"
                    aria-label="Alternar tema"
                >
                    {isDark ? <Sun size={17} /> : <Moon size={17} />}
                </button>

                <button
                    className="hidden md:flex items-center gap-1.5 bg-[#e02020] hover:bg-[#fa2d48] text-white text-[13px] font-semibold px-3 py-1.5 rounded-md transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                    <User size={14} />
                    <span>Iniciar sesión</span>
                </button>
            </div>
        </header>
    );
}
