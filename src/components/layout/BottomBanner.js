import React from 'react';

/**
 * Banner inferior promocional (suscripción a Apple Music).
 * 
 * @returns {JSX.Element} Banner estático fijo en la parte inferior.
 */
export default function BottomBanner() {
    return (
        <div className="bg-gradient-to-r from-[#e02020] to-[#fa2d48] px-4 md:px-8 py-3 flex flex-col sm:flex-row items-center justify-between flex-shrink-0 gap-3 md:gap-6 relative overflow-hidden z-20">

            {/* Patrón de fondo opcional (brillo sutil) */}
            <div className="absolute inset-0 bg-white opacity-[0.03] transform rotate-12 scale-150 translate-y-1/2 pointer-events-none" />

            {/* Textos del banner */}
            <div className="min-w-0 flex-1 text-center sm:text-left z-10 w-full">
                <p className="text-[14px] md:text-[15px] font-bold text-white tracking-tight leading-snug">
                    Obtén más de 100 millones de canciones gratis durante 1 mes
                </p>
                <p className="text-[12px] md:text-[13px] text-white/90 mt-0.5 hidden sm:block">
                    Además, tendrás tu biblioteca musical completa en todos tus dispositivos. 1 mes gratis, luego $ 16.900 al mes.
                </p>
            </div>

            {/* Botón de acción */}
            <button className="w-full sm:w-auto flex-shrink-0 bg-white text-[#e02020] text-[13px] md:text-[14px] font-bold px-5 py-2.5 rounded-full hover:bg-gray-100 hover:scale-[1.02] transform transition-all shadow-md z-10 cursor-pointer">
                Pruébalo gratis
            </button>

        </div>
    );
}
