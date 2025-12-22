import { Instagram, Linkedin, Sprout, Twitter } from 'lucide-react';
import React from 'react';

   const experts = [
        {
            id: 'e1',
            name: 'Dr. Sarah Green',
            role: 'Botanist',
            image: 'https://images.unsplash.com/photo-1623813754430-44650fd2a905?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            id: 'e2',
            name: 'Mike Rivers',
            role: 'Landscape Architect',
            image: 'https://images.unsplash.com/photo-1580982175561-7b0b42d770be?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
            id: 'e3',
            name: 'Emily Chen',
            role: 'Plant Pathologist',
            image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        }
    ];


const ExpertsSection = () => {
    return (
        <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Meet Our Green Experts</h2>
                            <p className="text-gray-500">Passionate professionals dedicated to your plant journey</p>
                        </div>
                        <button className="hidden md:block text-green-600 font-bold hover:text-green-700 transition-colors">
                            View All Team &rarr;
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {experts.map((expert) => (
                            <div key={expert.id} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
                                <div className="relative mb-6">
                                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-green-100 shadow-lg">
                                        <img src={expert.image} alt={expert.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute bottom-0 right-0 bg-green-500 p-2 rounded-full border-4 border-white">
                                        <Sprout className="w-4 h-4 text-white" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{expert.name}</h3>
                                <p className="text-green-600 font-medium mb-4">{expert.role}</p>
                                <div className="flex gap-4">
                                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors"><Instagram className="w-5 h-5"/></button>
                                    <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5"/></button>
                                    <button className="p-2 text-gray-400 hover:text-blue-700 transition-colors"><Linkedin className="w-5 h-5"/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
    );
};

export default ExpertsSection;