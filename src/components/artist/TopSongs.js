import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import SongRow from '../ui/SongRow';

// Datos estáticos representando las canciones más populares
const MOCK_TOP_SONGS = [
    { id: 1, title: "POR SI MAÑANA NO ESTOY", artist: "GANTEL y BELLAKz", sub: "2026", bg: "from-purple-700 to-purple-900" },
    { id: 2, title: "Cristiniando", artist: "Nueva Luna", sub: "2026", bg: "from-red-700 to-red-900" },
    { id: 3, title: "Autopilot", artist: "Autopilot · Single", sub: "2024", bg: "from-slate-600 to-slate-800" },
    { id: 4, title: "OMW (feat. Kris R. & Lunay) [Remix]", artist: "OMW (REMIX)", sub: "Si...", bg: "from-blue-700 to-blue-900" },
    { id: 5, title: "OMW", artist: "OMW · Single", sub: "2024", bg: "from-emerald-700 to-emerald-900" },
    { id: 6, title: "DISIMULA", artist: "DISIMULA · Single", sub: "2025", bg: "from-violet-700 to-violet-900" },
    { id: 7, title: "FAYA", artist: "FAYA · Single", sub: "2025", bg: "from-orange-700 to-orange-900" },
    { id: 8, title: "te imaginas?", artist: "te imaginas? · Single", sub: "2025", bg: "from-pink-700 to-pink-900" },
    { id: 9, title: "Intenciones", artist: "Nueva Luna", sub: "2026", bg: "from-cyan-700 to-cyan-900" },
];

/**
 * Sección que renderiza la lista de las canciones principales ('Top canciones').
 * 
 * @returns {JSX.Element} Cuadrícula (grid) o lista con las filas de canciones.
 */
export default function TopSongs({ togglePlay }) {
    const [hoveredSongId, setHoveredSongId] = useState(null);

    return (
        <section className="font-apple flex-1 min-w-0">
            <h2 className="text-[17px] font-bold mb-3.5 flex items-center group cursor-pointer text-black dark:text-white w-max transition-colors">
                Top canciones
                <ChevronRight size={18} className="text-black/40 dark:text-white/40 group-hover:text-black dark:group-hover:text-white transition-colors ml-0.5" />
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-x-6 gap-y-1">
                {MOCK_TOP_SONGS.map(song => (
                    <SongRow
                        key={song.id}
                        song={song}
                        hovered={hoveredSongId === song.id}
                        onHover={() => setHoveredSongId(song.id)}
                        onLeave={() => setHoveredSongId(null)}
                        onClick={togglePlay}
                    />
                ))}
            </div>
        </section>
    );
}
