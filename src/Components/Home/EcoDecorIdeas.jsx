import React from "react";

const ideas = [
  {
    title: "Minimal Green Corner",
    desc: "Style a cozy corner with snake plants and ceramic pots for a calm, minimalist vibe.",
    img: "https://images.unsplash.com/photo-1605260345918-fa25dd6c67ac?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Hanging Garden",
    desc: "Use hanging planters to save space and add a fresh, floating greenery feel.",
    img: "https://images.unsplash.com/photo-1611679642034-e423cda88be0?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Workspace Refresh",
    desc: "Boost productivity with small desk plants like succulents and peace lilies.",
    img: "https://images.unsplash.com/photo-1581773340029-480b61d5795a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const EcoDecorIdeas = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-4">
            Eco Decor Ideas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover beautiful ways to style your living space with indoor plants
            and create a calm, eco-friendly environment.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg
                         hover:shadow-2xl transition-all duration-500
                         hover:-translate-y-2"
            >
              <div className="overflow-hidden">
                <img
                  src={idea.img}
                  alt={idea.title}
                  className="w-full h-60 object-cover
                             group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-green-700 mb-2">
                  {idea.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {idea.desc}
                </p>

                <button
                  className="inline-block px-5 py-2 text-sm font-medium
                             text-green-700 border border-green-600
                             rounded-full hover:bg-green-600 hover:text-white
                             transition-all duration-300"
                >
                  Explore Idea →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Bring Nature Into Your Home
          </h3>
          <p className="text-gray-600 mb-6">
            Small plant styling choices can completely transform your space.
          </p>
          <button
            className="relative px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] group-hover:ring-2 ring-green-400/50 ring-offset-2 ring-offset-transparent"
          >
            Explore Indoor Plants
          </button>
        </div>

      </div>
    </section>
  );
};

export default EcoDecorIdeas;