import { ArrowRight, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

const TopPlants = () => {
    const [topRatedPlants, setTopRatedPlants] = useState([]);

    useEffect(() => {
        const loadPlant = async () => {
            fetch('/Plants.json')
                .then(res => res.json())
                .then(data => {
                    const topFour = data
                        .sort((a, b) => b.rating - a.rating)
                        .slice(0, 4);
                    setTopRatedPlants(topFour);
                })
                .catch(err => {
                    console.error("Error loading plants:", err);
                });
        }
        loadPlant();
    }, []);

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Rated Indoor Plants</h2>
                    <div className="w-20 h-1 bg-green-500 mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-600">Curated selections for your personal sanctuary</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {topRatedPlants.map((plant) => (
                        <div key={plant.plantId} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
                            <div className="relative h-64 overflow-hidden shrink-0">
                                <img 
                                    src={plant.image} 
                                    alt={plant.plantName} 
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold text-gray-700 rounded-full">
                                    {plant.category}
                                </span>
                            </div>
                            
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-800">{plant.plantName}</h3>
                                    <span className="text-green-600 font-bold">${plant.price}</span>
                                </div>
                                <div className="flex items-center mb-6">
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    <span className="ml-1 text-sm text-gray-500">{plant.rating} / 5.0</span>
                                </div>
                                
                                <NavLink 
                                    to={`/plant-details/${plant.plantId}`} 
                                    className="mt-auto w-full py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2 group-hover:gap-3"
                                >
                                    View Details <ArrowRight className="w-4 h-4" />
                                </NavLink>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TopPlants;