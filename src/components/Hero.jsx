import React from "react";
import { Link } from "react-router-dom";
export default function Hero() {
    return (
        <section className="w-full bg-gradient-to-r from-blue-600 to-purple-600dark:from-blue-700 dark:to-purple-700 py-20 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
                Selamat Datang di MiniMarket
            </h1>
            <p className="text-lg opacity-90 mb-6">
                Belanja kebutuhanmu dengan cepat, mudah, dan nyaman.
            </p>
            <Link
                to="/"
                className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadowhover:bg-gray-100 transition">
                Belanja Sekarang
            </Link>
        </section>
    );
}