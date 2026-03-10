import React from 'react';

/**
 * Componente visual para indicar que una canción tiene contenido explícito (E).
 * 
 * @returns {JSX.Element} Una etiqueta pequeña con la letra "E".
 */
export default function ExplicitBadge() {
    return (
        <span
            className="inline-flex items-center justify-center w-3.5 h-3.5 bg-black/20 dark:bg-white/20 text-black dark:text-white text-[8px] font-bold rounded-[3px] ml-1.5 align-middle transition-colors"
            title="Contenido explícito"
        >
            E
        </span>
    );
}
