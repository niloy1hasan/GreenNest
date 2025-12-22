import React from 'react';
import Footer from '../Footer/Footer';
import HeroSection from './HeroSection/HeroSection';
import ExpertsSection from './ExpertsSection';
import TopPlants from './TopPlants';
import CareTips from './CareTips';
import EcoDecorIdeas from './EcoDecorIdeas';

const Home = () => {
    return (
        <>
        <HeroSection></HeroSection>
        <div className="font-sans text-gray-800">
            <TopPlants></TopPlants>
            <CareTips></CareTips>
            <ExpertsSection></ExpertsSection>
            <EcoDecorIdeas></EcoDecorIdeas>
        </div>

        <Footer></Footer>
        </>
    );
};

export default Home;