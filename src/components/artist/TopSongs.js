import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import SongRow from '../ui/SongRow';
import img3 from '../../assets/img-3.jpg'
import img4 from '../../assets/img-4.jpg'
import img5 from '../../assets/img-5.png'
import img6 from '../../assets/img-6.jpg'
import img7 from '../../assets/img-7.jpg'
import img8 from '../../assets/img-8.jpg'
import img9 from '../../assets/img-9.png'
import img10 from '../../assets/img-10.png'

// Datos estáticos representando las canciones más populares
const MOCK_TOP_SONGS = [
    { id: 1, title: "POR SI MAÑANA NO ESTOY", artist: "GANTEL y BELLAKz", sub: "2026", bg: img3 },
    { id: 2, title: "Cristiniando", artist: "Nueva Luna", sub: "2026", bg: img4 },
    { id: 3, title: "Autopilot", artist: "Autopilot · Single", sub: "2024", bg: img5 },
    { id: 4, title: "OMW (feat. Kris R. & Lunay) [Remix]", artist: "OMW (REMIX)", sub: "Si...", bg: img6 },
    { id: 5, title: "OMW", artist: "OMW · Single", sub: "2024", bg: img7 },
    { id: 6, title: "DISIMULA", artist: "DISIMULA · Single", sub: "2025", bg: img8 },
    { id: 7, title: "FAYA", artist: "FAYA · Single", sub: "2025", bg: img9 },
    { id: 8, title: "te imaginas?", artist: "te imaginas? · Single", sub: "2025", bg: img10 },
    { id: 9, title: "Intenciones", artist: "Nueva Luna", sub: "2026", bg: img3 },
];

/**
 * Sección que renderiza la lista de las canciones principales ('Top canciones').
 * 
 * @returns {JSX.Element} Cuadrícula (grid) o lista con las filas de canciones.
 */
export default function TopSongs({ togglePlay, currentTrack }) {
    const [hoveredSongId, setHoveredSongId] = useState(null);

    return (
        <section className="font-apple flex-1 min-w-0">
            <h2 className="text-[17px] font-bold mb-3 text-black dark:text-white flex items-center gap-1 transition-colors">
                Top canciones <ChevronRight size={18} className="text-black/30 dark:text-white/30" />
            </h2>

            {/* Listado de canciones */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-0.5">
                {MOCK_TOP_SONGS.map(song => (
                    <SongRow
                        key={song.id}
                        song={song}
                        active={currentTrack?.id === song.id}
                        onClick={() => togglePlay(song)}
                        hovered={hoveredSongId === song.id}
                        onHover={() => setHoveredSongId(song.id)}
                        onLeave={() => setHoveredSongId(null)}
                    />
                ))}
            </div>
        </section>
    );
}
