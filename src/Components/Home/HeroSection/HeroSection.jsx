// HeroSection.js
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroSection = () => {
    const slides = [
        {
            id: 1,
            tag: 'New Collection',
            slogan: 'Nurture Your Green Space',
            description: 'Dive into a world of botanical wonder. Explore the beauty of indoor plants and master the art of their care with our expert guides.',
            cta: 'Shop Collection',
            stat: '500+ Species'
        },
        {
            id: 2,
            tag: 'Interior Design',
            slogan: 'Bringing Nature Indoors',
            description: 'Transform your living sanctuary. Discover how nature’s touch can revitalize your home aesthetics and improve air quality.',
            cta: 'View Gallery',
            stat: '100% Organic'
        },
        {
            id: 3,
            tag: 'Wellness',
            slogan: 'Healthy Plants, Happy Home',
            description: 'Create a serene environment. Experience the mental clarity and peace that comes with a thriving, green indoor garden.',
            cta: 'Start Growing',
            stat: 'Expert Support'
        },
    ];

    return (
        <div className="relative h-screen w-full overflow-hidden bg-slate-900 flex items-center justify-center font-sans">
            
            {/* --- Background Design Effects (No Images) --- */}
            {/* Glowing Orb 1 */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-green-500/30 rounded-full blur-[120px] animate-pulse" />
            {/* Glowing Orb 2 */}
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-emerald-700/20 rounded-full blur-[100px]" />
            {/* Glowing Orb 3 */}
            <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-lime-500/20 rounded-full blur-[80px]" />
            
            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <Swiper
                modules={[Pagination, Autoplay, EffectFade]}
                effect={'fade'}
                spaceBetween={30}
                slidesPerView={1}
                pagination={{
                    clickable: true,
                    dynamicBullets: true,
                }}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
                loop={true}
                className="w-full h-full max-w-7xl relative z-10"
            >
                {slides.map(slide => (
                    <SwiperSlide key={slide.id} className="flex items-center justify-center h-full">
                        <div className="w-full h-full flex flex-col items-center justify-center px-6 md:px-12">
                            
                            {/* Glassmorphism Content Card */}
                            <div className="relative max-w-4xl w-full p-8 md:p-16 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl flex flex-col items-center text-center overflow-hidden group">
                                
                                {/* Decorative gradient line top */}
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-50" />

                                {/* Tag */}
                                <span className="inline-block py-1 px-3 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-xs md:text-sm font-semibold tracking-wider uppercase mb-6">
                                    {slide.tag}
                                </span>

                                {/* Slogan with Gradient Text */}
                                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-green-100 to-green-400 drop-shadow-sm leading-tight">
                                    {slide.slogan}
                                </h1>

                                {/* Description */}
                                <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-light">
                                    {slide.description}
                                </p>

                                {/* Action Area */}
                                <div className="flex flex-col md:flex-row items-center gap-6 w-full justify-center">
                                    <button className="relative px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] group-hover:ring-2 ring-green-400/50 ring-offset-2 ring-offset-transparent">
                                        {slide.cta}
                                        <span className="ml-2">→</span>
                                    </button>
                                    
                                    {/* Stat / Secondary Info */}
                                    <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                                        <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
                                        {slide.stat}
                                    </div>
                                </div>

                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom CSS for Pagination dots to match theme (Optional override) */}
            <style jsx>{`
                :global(.swiper-pagination-bullet) {
                    background: white !important;
                    opacity: 0.3;
                    width: 10px;
                    height: 10px;
                }
                :global(.swiper-pagination-bullet-active) {
                    opacity: 1;
                    background: #4ade80 !important; /* Green-400 */
                    width: 24px;
                    border-radius: 8px;
                    transition: all 0.3s ease;
                }
            `}</style>
        </div>
    );
};

export default HeroSection;