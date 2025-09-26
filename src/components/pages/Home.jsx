// src/components/pages/Home.jsx
import { ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import Shopimg from "../../assets/shop.jpg"; // ✅ fixed path

export default function Home() {
  return (
    <motion.section
      className="scroll-mt-24"
      id="home"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="flex min-h-screen items-center bg-gradient-to-b from-gray-50 to-white">
        {/* Hero Section */}
        <section className="container mx-auto grid items-center gap-12 px-6 py-16 md:grid-cols-2">
          {/* Left Side - Text */}
          <div className="text-center md:text-left">
            <motion.h1
              className="mt-6 text-5xl font-extrabold tracking-tight text-gray-900 md:text-6xl"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Discover Your Style <br />
              <span className="text-indigo-600">With Us</span>
            </motion.h1>
            <p className="mt-6 text-lg text-gray-600 md:text-xl">
              Fashion, style & accessories at your fingertips. Curated
              collections to make you shine ✨
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
              <button className="flex items-center justify-center gap-2 rounded-2xl bg-black px-6 py-3 text-lg font-semibold text-white shadow-lg hover:bg-gray-800">
                <ShoppingBag className="h-5 w-5" /> Shop Now
              </button>
              <button className="flex items-center justify-center gap-2 rounded-2xl border border-gray-300 px-6 py-3 text-lg font-semibold text-gray-700 hover:bg-gray-100">
                <Star className="h-5 w-5 text-yellow-500" /> Best Sellers
              </button>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={Shopimg}
              alt="My Shop"
              className="max-w-1.5xl w-full transform rounded-3xl shadow-2xl transition duration-500 hover:scale-105"
            />
          </div>
        </section>
      </div>
    </motion.section>
  );
}
