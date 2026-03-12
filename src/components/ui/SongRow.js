import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import AlbumThumb from './AlbumThumb';
import ExplicitBadge from './ExplicitBadge';

/**
 * Representa una fila individual de una canción en una lista.
 * 
 * @param {Object} props - Propiedades del componente.
 * @param {Object} props.song - Datos de la canción (id, title, artist, sub, bg).
 * @param {boolean} props.hovered - Indica si el cursor está sobre la fila actual.
 * @param {Function} props.onHover - Función que se ejecuta al pasar el ratón por encima (mouseenter).
 * @param {Function} props.onLeave - Función que se ejecuta al retirar el ratón (mouseleave).
 * @returns {JSX.Element} Fila interactiva de la canción.
 */
export default function SongRow({ song, hovered, onHover, onLeave, onClick, active }) {
    return (
        <div
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            onClick={onClick}
            className={`flex items-center gap-3 p-1.5 rounded-lg cursor-pointer transition-colors duration-200 ${active ? "bg-black/10 dark:bg-white/[0.15]" : hovered ? "bg-black/5 dark:bg-white/[0.08]" : "hover:bg-black/5 dark:hover:bg-white/0.04"}`}
        >
            <AlbumThumb bg={song.bg} />

            <div className="flex-1 min-w-0 flex flex-col justify-center">
                <p className="text-[13px] font-medium text-black dark:text-white truncate leading-snug flex items-center transition-colors">
                    {song.title}
                    {/* Se asume que ciertas canciones son explícitas a modo de demo */}
                    {song.title.includes("OMW") || song.title.includes("DISIMULA") ? <ExplicitBadge /> : null}
                </p>
                <p className="text-[11px] text-black/50 dark:text-white/50 truncate mt-0.5 transition-colors">
                    {song.artist} &middot; {song.sub}
                </p>
            </div>

            {hovered ? (
                <MoreHorizontal size={16} className="text-black/80 dark:text-white/80 flex-shrink-0 hidden sm:block mr-2" />
            ) : (
                <MoreHorizontal size={16} className="text-transparent flex-shrink-0 hidden sm:block mr-2 transition-colors" />
            )}
        </div>
    );
}
