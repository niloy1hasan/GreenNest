import React, { useEffect, useState } from 'react';
import PlantCard from './PlantCard';

const AllPlants = () => {
    const [plantsData, setPlantsData] = useState([]);

    useEffect(()=>{
        const loadPlant = async()=> {
            fetch('/Plants.json')
            .then(res => res.json())
            .then(data => setPlantsData(data))
            .catch(err => {
                console.log(err);
            })
        }
        
        loadPlant();
        
    }, [plantsData]);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Top Rated Indoor Plants
          </h2>
          <div className="w-24 h-1.5 bg-green-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Bring life to your space with our curated selections. From air-purifying 
            wonders to statement trees, find your perfect personal sanctuary match.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 xl:gap-10">
          {plantsData.map((plant) => (
            <PlantCard key={plant.plantId} plant={plant} />
          ))}
        </div>

        {/* Bottom Call to Action (Optional) */}
        <div className="mt-16 text-center">
            <button className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-green-700 bg-green-100 hover:bg-green-200 transition-colors duration-300">
                View Full Collection
            </button>
        </div>

      </div>
    </section>
  );
};

export default AllPlants;