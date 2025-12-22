import { Droplets, Sprout, Sun } from 'lucide-react';
import React from 'react';


const careTips = [
        {
            id: 't1',
            title: 'Watering Wisely',
            desc: 'Overwatering is the #1 killer. Check the top inch of soil before adding water.',
            icon: <Droplets className="w-8 h-8 text-blue-500" />
        },
        {
            id: 't2',
            title: 'Sunlight Secrets',
            desc: 'Most indoor plants prefer bright, indirect light. Avoid harsh midday sun.',
            icon: <Sun className="w-8 h-8 text-yellow-500" />
        },
        {
            id: 't3',
            title: 'Fertilizing Facts',
            desc: 'Feed your plants during the growing season (spring/summer) for best results.',
            icon: <Sprout className="w-8 h-8 text-green-500" />
        }
    ];

const CareTips = () => {
    return (
        <section className="py-20 bg-green-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-800 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Essential Care Tips</h2>
                        <p className="text-green-100 opacity-80">Keep your green friends happy and healthy</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {careTips.map((tip) => (
                            <div key={tip.id} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/15 transition-colors">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                                    {tip.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{tip.title}</h3>
                                <p className="text-green-100 leading-relaxed">{tip.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
    );
};

export default CareTips;