import React from 'react';
import { X, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, MoreHorizontal } from 'lucide-react';
import image from '../../assets/img-3.jpg';

export default function FullScreenPlayer({
    track,
    isPlaying,
    togglePlay,
    currentTime,
    duration,
    onClose,
    onSeek,
    volume,
    setVolume
}) {
    if (!track) return null;

    const formatTime = (time) => {
        if (isNaN(time)) return "0:00";
        const mins = Math.floor(time / 60);
        const secs = Math.floor(time % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <div className="fixed inset-0 z-[100] bg-[#0c0c0c] text-white overflow-y-auto font-apple animate-in slide-in-from-bottom duration-500 flex flex-col items-center">

            {/* Fondo Ambiance Pulsante */}
            <div className="absolute inset-0 z-0 scale-125">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 z-10" />
                <img src={image} alt="" className="w-full h-full object-cover blur-[80px] opacity-60 animate-pulse transition-all duration-[3000ms]" />
            </div>

            {/* Cabecera / Handle */}
            <div className="w-full flex flex-col items-center z-20 pt-2 pb-6 px-6">
                <div className="w-10 h-1 rounded-full bg-white/20 mb-6 md:hidden" />
                <div className="w-full flex items-center justify-between">
                    <button
                        onClick={onClose}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    >
                        <X size={20} />
                    </button>
                    <div className="flex flex-col items-center flex-1">
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Sonando ahora</span>
                    </div>
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
            </div>

            {/* Contenedor de Contenido Principal (Scrollable en móviles si es necesario) */}
            <div className="flex-1 w-full max-w-lg md:max-w-6xl z-10 flex flex-col md:flex-row items-center justify-center px-6 md:px-8 pb-10 md:pb-12 gap-8 md:gap-16">

                {/* Portada - Dinámica */}
                <div className="w-full aspect-square md:w-[480px] rounded-2xl md:rounded-3xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-700 hover:scale-[1.02]">
                    <img src={image} alt={track.title} className="w-full h-full object-cover" />
                </div>

                {/* Controles Info y Playback */}
                <div className="flex-1 w-full flex flex-col justify-center">
                    {/* Títulos */}
                    <div className="mb-8 text-center md:text-left">
                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight mb-2 text-white drop-shadow-sm">
                            GANTEL y BELLAKz
                        </h1>
                        <p className="text-xl md:text-2xl text-white/50 font-medium tracking-tight">
                            BASSY - OMAR COURTZ
                        </p>
                    </div>

                    {/* Barra de Progreso */}
                    <div className="mb-8">
                        <div className="relative h-1.5 md:h-2 group cursor-pointer w-full">
                            <input
                                type="range"
                                min="0"
                                max={duration || 100}
                                value={currentTime}
                                onChange={(e) => onSeek(e.target.value)}
                                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                            />
                            <div className="absolute inset-0 bg-white/10 rounded-full z-0 overflow-hidden">
                                <div
                                    className="h-full bg-white/90 rounded-full shadow-[0_0_12px_rgba(255,255,255,0.3)] transition-all duration-100"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                        <div className="flex justify-between mt-3 text-[12px] md:text-sm font-bold text-white/30 tabular-nums uppercase tracking-wider">
                            <span>{formatTime(currentTime)}</span>
                            <span>-{formatTime(duration - currentTime)}</span>
                        </div>
                    </div>

                    {/* Botones de Control */}
                    <div className="flex items-center justify-between mb-12">
                        <Shuffle size={20} className="text-white/20 hover:text-white transition-colors cursor-pointer" />

                        <div className="flex items-center gap-8 md:gap-14">
                            <button className="text-white hover:scale-120 active:scale-90 transition-all">
                                <SkipBack size={42} fill="currentColor" stroke="none" />
                            </button>

                            <button
                                onClick={togglePlay}
                                className="w-16 h-16 md:w-24 md:h-24 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-xl"
                            >
                                {isPlaying ? <Pause size={36} fill="currentColor" stroke="none" /> : <Play size={36} fill="currentColor" stroke="none" className="ml-1" />}
                            </button>

                            <button className="text-white hover:scale-120 active:scale-90 transition-all">
                                <SkipForward size={42} fill="currentColor" stroke="none" />
                            </button>
                        </div>

                        <Repeat size={20} className="text-white/20 hover:text-white transition-colors cursor-pointer" />
                    </div>

                    {/* Volumen */}
                    <div className="flex items-center gap-5 px-2">
                        <div className="text-white/30">
                            <Volume2 size={16} />
                        </div>
                        <div className="flex-1 relative h-1.5 flex items-center">
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={volume}
                                onChange={e => setVolume(e.target.value)}
                                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                            />
                            <div className="absolute inset-0 bg-white/10 rounded-full z-0 overflow-hidden">
                                <div
                                    className="h-full bg-white/40 rounded-full"
                                    style={{ width: `${volume}%` }}
                                />
                            </div>
                        </div>
                        <div className="text-white/10">
                            <Volume2 size={24} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
