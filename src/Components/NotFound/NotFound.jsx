import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100 px-6">
      <div className="max-w-3xl w-full text-center">

        <div className="text-8xl mb-6 animate-bounce">🌱</div>

        <h1 className="text-7xl md:text-9xl font-extrabold text-green-600 mb-4">
          404
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Oops! This page couldn’t grow
        </h2>

        <p className="text-gray-600 max-w-xl mx-auto mb-10">
          The page you’re looking for doesn’t exist or has been moved.
          Let’s get you back to a place where greenery thrives.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="px-8 py-3 rounded-full bg-green-600 text-white
                       hover:bg-green-700 shadow-lg hover:shadow-xl
                       transition-all duration-300"
          >
            Back to Home
          </Link>

          <Link
            to="/plants"
            className="px-8 py-3 font-medium rounded-full border border-green-600
                       text-green-700 hover:bg-green-600 hover:text-white
                       transition-all duration-300"
          >
             Explore Plants
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
