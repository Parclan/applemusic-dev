import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import AlbumThumb from '../ui/AlbumThumb';
import image from '../../assets/img-3.jpg';

export default function BottomPlayer({
    track,
    isPlaying,
    togglePlay,
    currentTime,
    duration,
    onOpenFull,
    volume,
    setVolume
}) {
    const formatTime = (time) => {
        if (isNaN(time)) return "0:00";
        const mins = Math.floor(time / 60);
        const secs = Math.floor(time % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    if (!track) return (
        <div className="h-16 bg-white/95 dark:bg-[#1e1e1e]/95 border-t border-black/5 dark:border-white/[0.08] flex items-center justify-center text-black/30 dark:text-white/30 text-sm font-apple">
            Play music in BASSYY
        </div>
    );

    return (
        <div className="h-[72px] md:h-16 bg-white/80 dark:bg-[#1e1e1e]/80 backdrop-blur-xl border-t border-black/5 dark:border-white/[0.08] flex items-center px-4 md:px-6 z-[60] fixed bottom-0 left-0 right-0 w-full font-apple transition-all">

            {/* Barra de Progreso Superior */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-black/5 dark:bg-white/10 overflow-hidden">
                <div
                    className="h-full bg-[#fa2d48] transition-all duration-300 shadow-[0_0_8px_rgba(250,45,72,0.4)]"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Layout en 3 Columnas (Desktop) / 2 Columnas (Mobile) */}
            <div className="flex w-full items-center justify-between gap-4">

                {/* 1. INFO TRACK (Izquierda) */}
                <div
                    className="flex items-center gap-3 min-w-0 flex-1 md:flex-[0_1_300px] cursor-pointer group active:scale-[0.98] transition-transform"
                    onClick={onOpenFull}
                >
                    <div className="relative flex-shrink-0 shadow-md group-hover:shadow-[#fa2d48]/20 transition-shadow">
                        <AlbumThumb bg={image} size="sm" />
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-[14px] md:text-[15px] font-bold text-black dark:text-white truncate tracking-tight">
                            GANTEL y BELLAKz
                        </span>
                        <span className="text-[11px] md:text-[12px] text-black/50 dark:text-white/50 truncate font-medium">
                            BASSY - OMAR COURTZ
                        </span>
                    </div>
                </div>

                {/* 2. CONTROLES (Centro - En móvil solo play/pause) */}
                <div className="flex items-center justify-center gap-6 md:gap-8 flex-1 md:flex-initial">
                    <button className="hidden md:block text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors">
                        <SkipBack size={24} fill="currentColor" stroke="none" />
                    </button>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            togglePlay();
                        }}
                        className="w-10 h-10 flex items-center justify-center text-black dark:text-white hover:scale-110 active:scale-90 transition-transform cursor-pointer"
                        aria-label={isPlaying ? "Pausa" : "Reproducir"}
                    >
                        {isPlaying ? <Pause size={30} fill="currentColor" /> : <Play size={30} fill="currentColor" />}
                    </button>

                    <button className="hidden md:block text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors">
                        <SkipForward size={24} fill="currentColor" stroke="none" />
                    </button>
                </div>

                {/* 3. VOLUMEN Y TIEMPO (Derecha - Oculto en móviles) */}
                <div className="hidden md:flex items-center gap-6 flex-1 justify-end">
                    <div className="flex flex-col items-end gap-0.5">
                        <span className="text-[10px] font-bold text-black/40 dark:text-white/40 tabular-nums">
                            {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                    </div>
                    <div className="flex items-center gap-3 w-32 group">
                        <Volume2 size={16} className="text-black/40 dark:text-white/40" />
                        <div className="flex-1 relative h-1 flex items-center bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={volume}
                                onChange={e => setVolume(e.target.value)}
                                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                            />
                            <div
                                className="h-full bg-black/60 dark:bg-white/60 rounded-full"
                                style={{ width: `${volume}%` }}
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
