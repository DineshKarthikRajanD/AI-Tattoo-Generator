import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="text-center">
          <h1 className="text-xl md:text-5xl font-extrabold tracking-tight leading-tight">
            AI <span className="text-indigo-600">Tattoo</span> Generator
          </h1>
          <p className="text-lg text-gray-600 mt-4">
            Type an idea get an clean, black-ink tattoo design. No background,
            high contrast, ideal for skin art.
          </p>
        </div>
        <div className="mt-8 text-center">
          <button
            className="inline-flex bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md font-semibold px-6 py-3"
            onClick={() => {
              navigate("/generate");
            }}
          >
            Generate a tattoo🔥
          </button>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 0.97 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <div className="bg-white border rounded-2xl p-4 shadow-sm mt-20">
            <div className="aspect-[4/2] rounded-lg bg-gradient-to-br from-indigo-50 to-pink-50 grid place-items-center">
              <div className="text-center">
                <div className="text-7xl mb-3">🖋️</div>
                <p className="text-gray-600 mt-10">
                  Your AI-Designed tattoo will look like this
                </p>
              </div>
              <p className="text-gray-600">
                Built with React + Tailwind + OpenRouter by (Dinesh Karthik)
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default LandingPage;
