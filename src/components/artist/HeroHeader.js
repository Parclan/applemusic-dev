import React from 'react';
import { Play, Pause, MoreHorizontal } from 'lucide-react';
import banner from '../../assets/img-1.jpg';

/**
 * Cabecera principal (Hero) del perfil del artista.
 * 
 * @param {Object} props - Propiedades del componente.
 * @param {string} props.artistName - Nombre del artista mostrado en grande.
 * @returns {JSX.Element} Banner imitando la estética oscura del perfil de artista.
 */
export default function HeroHeader({ artistName = "BASSYY", isPlaying, togglePlay }) {
    return (
        <section className="font-apple relative w-full h-[50vh] md:h-[60vh] min-h-[300px] md:min-h-[400px] overflow-hidden bg-[#000000] flex-shrink-0 group">

            {/* Imagen de fondo del artista */}
            <img
                src={banner}
                alt={artistName}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />

            {/* Degradado oscuro sólo en la parte inferior para que el texto resalte pero la imagen sea nítida */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />

            {/* Nombre del artista y controles de reproducción */}
            <div className="absolute px-6 bottom-6 md:px-10 md:bottom-8 w-full flex flex-row items-center justify-between z-10">

                {/* Grupo Izquierdo: Play + Nombre */}
                <div className="flex items-center gap-3">
                    <button
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#fa2d48] text-white flex items-center justify-center hover:scale-105 hover:bg-[#ff3b55] transition-all cursor-pointer shadow-lg shadow-[#fa2d48]/20"
                        aria-label={isPlaying ? `Pausar éxitos de ${artistName}` : `Reproducir éxitos de ${artistName}`}
                        onClick={togglePlay}
                    >
                        {isPlaying ? (
                            <Pause size={18} fill="white" />
                        ) : (
                            <Play size={18} fill="white" className="ml-1" />
                        )}
                    </button>

                    <h1 className="text-2xl md:text-[40px] font-bold tracking-normal text-white drop-shadow-md">
                        {artistName}
                    </h1>
                </div>

                {/* Grupo Derecho: Opciones (...) */}
                <button
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/60 border border-white/5 flex items-center justify-center text-white/90 hover:bg-black hover:text-white transition-colors backdrop-blur-md cursor-pointer"
                    aria-label="Más opciones del artista"
                >
                    <MoreHorizontal size={18} />
                </button>
            </div>
        </section>
    );
}
