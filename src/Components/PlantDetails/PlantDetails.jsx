import React, { useState, useEffect, useContext } from 'react'; // Switched use to useContext
import { useParams, useNavigate } from 'react-router-dom';
import { Star, CheckCircle, Calendar, Mail, User, Package, ArrowRight, ArrowLeft } from 'lucide-react';
import { AuthContext } from '../../Context/AuthContext';

const PlantDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext); // Standard context usage
    
    const [plant, setPlant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        const getPlantById = async () => {
            setLoading(true);
            try {
                const res = await fetch('/Plants.json');
                const data = await res.json();
                // Match the ID from URL to the plantId in your JSON
                const singlePlant = data.find(p => p.plantId === Number(id));
                setPlant(singlePlant);
            } catch (err) {
                console.error("Error fetching plant details:", err);
            } finally {
                setLoading(false);
            }
        };

        if (id) getPlantById();
    }, [id]); // Only need id here

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setShowToast(true);
            setFormData({ name: '', email: '' });
            setTimeout(() => setShowToast(false), 3000);
        }, 1500);
    };

    // Loading State
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
        );
    }

    // Error State (if plant not found)
    if (!plant) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <h2 className="text-2xl font-bold mb-4">Plant not found!</h2>
                <button onClick={() => navigate('/')} className="text-green-600 underline">Return Home</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans relative">
            {showToast && (
                <div className="fixed top-5 right-5 z-50 animate-bounce">
                    <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3">
                        <CheckCircle className="w-6 h-6" />
                        <div>
                            <h4 className="font-bold">Consultation Booked!</h4>
                            <p className="text-sm text-green-100">We'll contact you shortly.</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto">
                <button 
                    onClick={() => navigate(-1)} 
                    className="flex items-center text-gray-500 hover:text-green-600 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" /> Back to Collection
                </button>

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        
                        <div className="relative h-96 lg:h-full bg-gray-100">
                            <img 
                                src={plant.image} 
                                alt={plant.plantName} 
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-6 left-6">
                                <span className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-gray-800 shadow-sm">
                                    {plant.availableStock > 0 ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </div>
                        </div>

                        <div className="p-8 lg:p-12 flex flex-col justify-center">
                            <div className="mb-8">
                                <div className="flex justify-between items-start mb-4">
                                    <h1 className="text-4xl font-extrabold text-gray-900">{plant.plantName}</h1>
                                    <div className="text-2xl font-bold text-green-600">${plant.price?.toFixed(2)}</div>
                                </div>
                                
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="flex items-center text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-5 h-5 ${i < Math.floor(plant.rating) ? 'fill-current' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <span className="text-gray-500 text-sm">{plant.rating} / 5.0</span>
                                    <span className="text-gray-300">|</span>
                                    <div className="flex items-center text-gray-500 text-sm gap-1">
                                        <Package className="w-4 h-4" /> {plant.availableStock} available
                                    </div>
                                </div>

                                <p className="text-gray-600 leading-relaxed mb-6">
                                    {plant.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
                                        {plant.category}
                                    </span>
                                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                                        Care: {plant.careLevel}
                                    </span>
                                </div>
                            </div>

                            <hr className="border-gray-100 mb-8" />

                            <div className="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-green-100 rounded-lg text-green-600">
                                        <Calendar className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">Book a Plant Consultation</h3>
                                        <p className="text-sm text-gray-500">Get expert advice on caring for this plant.</p>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="relative">
                                        <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            placeholder="Your Name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                                        />
                                    </div>
                                    
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            placeholder="Your Email Address"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2
                                            ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-green-600'}`}
                                    >
                                        {isSubmitting ? "Processing..." : <>Book Now <ArrowRight className="w-5 h-5" /></>}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantDetails;