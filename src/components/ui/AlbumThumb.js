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
    return (
        <div className={`${s} rounded-md bg-gradient-to-br ${bg} flex items-center justify-center shadow-sm`}>
            <Music className="text-white/30" size={size === "lg" ? 28 : 16} />
        </div>
    );
}
