import React from 'react';
import ExplicitBadge from '../ui/ExplicitBadge';
import { Play } from 'lucide-react';

/**
 * Sección que destaca el último lanzamiento del artista.
 * 
 * @returns {JSX.Element} Tarjeta con la información del último álbum o sencillo.
 */
export default function LatestRelease() {
    return (
        <section className="lg:w-64 xl:w-72 flex-shrink-0 group">
            <h2 className="text-[17px] font-bold mb-3.5 text-black dark:text-white tracking-tight flex items-center justify-between transition-colors">
                Último lanzamiento
            </h2>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-center gap-4 bg-white dark:bg-[#252525] hover:bg-black/5 dark:hover:bg-[#2c2c2e] p-4 rounded-xl transition-colors cursor-pointer border border-black/5 dark:border-white/[0.05] shadow-sm dark:shadow-none">

                {/* Portada del Álbum Placeholder (Representando "Nueva Luna") */}
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 lg:w-full lg:h-auto lg:aspect-square flex-shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#3d1e1e] to-[#731010] shadow-md group">
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* Texto abstracto para simular álbum real si no hay img */}
                        <span className="text-white/30 font-serif italic text-2xl lg:text-4xl font-bold tracking-widest px-2 text-center drop-shadow-lg">
                            NUEVA<br />LUNA
                        </span>
                    </div>

                    {/* Overlay de hover imitando Apple Music */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
                        <button className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 transition-transform">
                            <Play size={16} fill="white" className="ml-1" />
                        </button>
                    </div>
                </div>

                {/* Detalles del Lanzamiento */}
                <div className="flex flex-col flex-1 lg:w-full lg:mt-2">
                    {/* Categoría y Fecha */}
                    <div className="flex items-center text-[11px] text-[#fa2d48] font-bold uppercase tracking-wider mb-1">
                        <span className="text-black/50 dark:text-white/50 text-[10px] ml-1 tracking-normal font-medium transition-colors">
                            ÁLBUM • 17 FEB 2026
                        </span>
                    </div>

                    <h3 className="text-[15px] font-bold text-black dark:text-white leading-snug truncate transition-colors">
                        Nueva Luna <ExplicitBadge />
                    </h3>
                    <p className="text-[13px] text-black/50 dark:text-white/50 mt-1 truncate transition-colors">
                        BASSYY
                    </p>
                </div>
            </div>
        </section>
    );
}
