import React from 'react';
import { Search, Home, Radio, ExternalLink } from 'lucide-react';
import music from '../../assets/logo.png';

/**
 * Componente que renderiza la barra de navegación lateral.
 * 
 * @param {Object} props - Propiedades del componente.
 * @param {boolean} props.isOpen - Indica si el sidebar está visible en la vista móvil.
 * @param {Function} props.onClose - Función para cerrar el sidebar en dispositivos móviles.
 * @returns {JSX.Element} Panel lateral con opciones principales de navegación.
 */
export default function Sidebar({ isOpen, onClose }) {
    // Simulación de los enlaces de la barra lateral
    const navItems = [
        { icon: <Home size={16} />, label: "Inicio", active: false },
        {
            icon: (
                <div className="w-[18px] h-[18px] grid grid-cols-2 gap-0.5">
                    {[0, 1, 2, 3].map(i => <div key={i} className={`rounded-[2px] ${i === 0 ? "bg-[#fa2d48]" : "bg-current"}`} />)}
                </div>
            ),
            label: "Novedades",
            active: true
        },
        { icon: <Radio size={16} />, label: "Radio", active: false },
    ];

    return (
        <>
            {/* Fondo semitransparente (Overlay) en dispositivos móviles */}
            {isOpen && (
                <div
                    className="md:hidden fixed inset-0 z-[25] bg-black/60 backdrop-blur-sm transition-opacity"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            {/* Contenedor principal de la Barra Lateral */}
            <aside className={`
                font-apple ${isOpen ? "translate-x-0" : "-translate-x-full"}
                md:translate-x-0
                fixed md:sticky z-30 md:z-10
                w-[240px] h-[calc(100dvh-56px)] md:h-[calc(100vh-56px)] 
                top-14 left-0
                bg-[#f9f9fb] dark:bg-[#1e1e1e] border-r border-black/5 dark:border-white/[0.08]
                flex flex-col gap-2 p-3 flex-shrink-0
                transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]
            `}>

                {/* Barra de Búsqueda */}
                <div className="relative mb-3 group">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Search size={14} className="text-black/40 dark:text-white/40 group-focus-within:text-black/80 dark:group-focus-within:text-white/80 transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Buscar"
                        className="w-full bg-black/5 dark:bg-[#2a2a2e] text-[13px] text-black dark:text-white placeholder-black/40 dark:placeholder-white/40 rounded-md py-2 pl-9 pr-3 focus:outline-none focus:ring-1 focus:ring-[#fa2d48] transition-all"
                    />
                </div>

                {/* Botón de Inicio de Sesión (Solo móvil/tablet) */}
                <button
                    className="md:hidden flex items-center gap-2 bg-[#fa2d48] hover:bg-[#e02020] text-white text-[14px] font-semibold px-3 py-2.5 mb-2 rounded-md transition-all shadow-sm cursor-pointer w-full"
                >
                    <div className="bg-white/20 p-1 rounded-full">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </div>
                    <span>Iniciar sesión</span>
                </button>

                {/* Enlaces de Navegación */}
                <nav className="flex flex-col gap-0.5">
                    {navItems.map(({ icon, label, active }) => (
                        <button
                            key={label}
                            className={`
                flex items-center gap-3 px-3 py-2 rounded-md text-[14px] font-medium w-full text-left
                transition-all cursor-pointer
                ${active
                                    ? "bg-black/5 dark:bg-white/[0.08] text-[#fa2d48]"
                                    : "text-black/70 dark:text-white/70 hover:bg-black/5 dark:hover:bg-white/[0.05] hover:text-black dark:hover:text-white"
                                }
              `}
                        >
                            <span className={`${active ? "text-[#fa2d48]" : "text-black/50 dark:text-white/50"} flex-shrink-0`}>
                                {icon}
                            </span>
                            {label}
                        </button>
                    ))}
                </nav>

                {/* Espaciador flexible para empujar el enlace inferior */}
                <div className="flex-1" />

                {/* Enlace para abrir la App Nativa */}
                <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-black/5 dark:bg-white/[0.05] hover:bg-black/10 dark:hover:bg-white/[0.1] rounded-md text-[#fa2d48] font-medium text-[13px] transition-colors cursor-pointer w-full mt-4">
                    <img src={music} alt="Music" className="w-6 h-6" />
                    <span>Abrir en Música</span>
                    <ExternalLink size={12} className="opacity-70" />
                </button>
            </aside>
        </>
    );
}
