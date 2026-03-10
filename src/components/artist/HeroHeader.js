import React from 'react';
import { Play, MoreHorizontal } from 'lucide-react';

/**
 * Cabecera principal (Hero) del perfil del artista.
 * 
 * @param {Object} props - Propiedades del componente.
 * @param {string} props.artistName - Nombre del artista mostrado en grande.
 * @returns {JSX.Element} Banner imitando la estética oscura del perfil de artista.
 */
export default function HeroHeader({ artistName = "BASSYY" }) {
    return (
        <section className="relative w-full h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden bg-[#000000] flex-shrink-0">
            {/* Fondo oscuro con un gradiente sutil simulando profundidad espacial/tecnológica */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-[#050505] to-[#1c1c1e]" />

            {/* Resplandor superior sutil */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-white/[0.03] blur-3xl pointer-events-none" />

            {/* Degradado inferior para transición suave con el resto de la página */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1c1c1e] to-transparent pointer-events-none" />

            {/* Nombre del artista y controles de reproducción */}
            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-8 flex items-center justify-between right-4 md:right-8 z-10">

                {/* Grupo Izquierdo: Play + Nombre */}
                <div className="flex items-center gap-4">
                    <button
                        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#fa2d48] text-white flex items-center justify-center hover:scale-105 hover:bg-[#ff3b55] transition-all cursor-pointer shadow-lg shadow-[#fa2d48]/20"
                        aria-label={`Reproducir éxitos de ${artistName}`}
                    >
                        <Play size={20} fill="white" className="ml-1" />
                    </button>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight text-white drop-shadow-md">
                        {artistName}
                    </h1>
                </div>

                {/* Grupo Derecho: Opciones (...) */}
                <button
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors backdrop-blur-sm shadow-sm"
                    aria-label="Más opciones del artista"
                >
                    <MoreHorizontal size={18} />
                </button>
            </div>
        </section>
    );
}
