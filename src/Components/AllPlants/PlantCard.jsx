import React from 'react';
import { Star, ArrowRight, Leaf } from 'lucide-react';
import { NavLink } from 'react-router';

const PlantCard = ({ plant }) => {
  const {
    plantId, 
    plantName, 
    category, 
    price, 
    rating, 
    image, 
    careLevel 
  } = plant;

  const getCareColor = (level) => {
    switch(level.toLowerCase()) {
      case 'easy': return 'text-green-600 bg-green-50';
      case 'moderate': return 'text-yellow-600 bg-yellow-50';
      case 'advanced': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={image} 
          alt={plantName} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 text-xs font-bold text-gray-800 uppercase tracking-wider rounded-full shadow-sm">
          {category}
        </span>

        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-green-700 transition-colors">
            {plantName}
          </h3>
          <span className="text-lg font-bold text-green-600">
            ${price.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-600">{rating}</span>
            <span className="text-xs text-gray-400">/ 5.0</span>
          </div>
          
          <div className={`px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1 ${getCareColor(careLevel)}`}>
            <Leaf className="w-3 h-3" />
            {careLevel} Care
          </div>
        </div>

        <div className="mt-auto">
          <NavLink to={`/plant-details/${plantId}`} className="w-full py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-green-600 transition-all duration-300 flex items-center justify-center gap-2 group-hover:gap-3 shadow-lg hover:shadow-green-500/30">
            View Details 
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;