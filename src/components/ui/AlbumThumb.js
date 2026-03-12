import React from 'react';
import { Music } from 'lucide-react';

/**
 * Componente que muestra una miniatura de álbum o canción.
 * 
 * @param {Object} props - Propiedades del componente.
 * @param {string} props.bg - Clases de Tailwind para el fondo (por defecto degrado).
 * @param {"sm" | "lg"} [props.size="sm"] - Tamaño de la miniatura ("sm" para listas, "lg" para destacados).
 * @returns {JSX.Element} Miniatura con ícono de música incrustado.
 */
export default function AlbumThumb({ bg, size = "sm" }) {
    const s = size === "lg" ? "w-20 h-20 md:w-24 md:h-24" : "w-10 h-10 flex-shrink-0";

    // Si bg es una imagen (empieza por /static/ o es un import/blob/base64), se renderiza como img
    // Si bg es un gradiente de Tailwind (empieza por from-), se usa como clase
    const isImage = typeof bg === 'string' ? (bg.startsWith('/') || bg.startsWith('data:') || bg.includes('http')) : !!bg;

    return (
        <div className={`${s} rounded-md ${!isImage ? `bg-gradient-to-br ${bg}` : 'bg-black/5'} flex items-center justify-center shadow-sm overflow-hidden`}>
            {isImage ? (
                <img src={bg} alt="" className="w-full h-full object-cover" />
            ) : (
                <Music className="text-white/30" size={size === "lg" ? 28 : 16} />
            )}
        </div>
    );
}
