import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroImage from '../assets/qr-hero.png'; // Ensure image exists

export default function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/login');
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-green-200 min-h-screen flex flex-col justify-center items-center px-4 py-10">
      {/* Header */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-green-800 text-center mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        QR4Change: A Smart City Grievance Solution
      </motion.h1>

      {/* Description */}
      <motion.p
        className="text-center max-w-3xl text-gray-800 text-lg md:text-xl mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        Seamlessly report civic issues in your locality using QR codes placed across the city. 
        <strong> QR4Change</strong> empowers citizens to raise complaints, track resolutions, and connect with municipal authorities — all with a simple scan.
      </motion.p>

      {/* Image */}
      <motion.img
        src={HeroImage}
        alt="Smart City QR Illustration"
        className="w-full max-w-md md:max-w-lg mb-10 rounded-xl shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      />

      {/* CTA Buttons */}
      <motion.div
        className="flex flex-col md:flex-row gap-6"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <button
          onClick={handleStart}
          className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg text-lg transition-transform transform hover:scale-105"
        >
          Report an Issue
        </button>

        <button
          onClick={handleStart}
          className="px-8 py-3 bg-white hover:bg-green-100 border border-green-600 text-green-700 rounded-full shadow text-lg transition-transform transform hover:scale-105"
        >
          Already Registered
        </button>
      </motion.div>

      {/* Footer */}
      <motion.p
        className="text-sm text-gray-600 mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        Built for smarter, cleaner, and more responsive cities 🚀
      </motion.p>
    </div>
  );
}
