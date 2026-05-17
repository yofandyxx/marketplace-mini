import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Header() {
    const { cart } = useCart();
    const [dark, setDark] = useState(false);
    // Toggle Dark Mode
    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [dark]);
    return (

        <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-700">

            <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">

                {/* LOGO */}
                <Link
                    to="/"
                    className="text-2xl font-bold text-blue-600 dark:text-blue-400"
                >
                    MiniMarket
                </Link>
                <div className="flex items-center gap-4">
                    {/* CART */}
                    <Link
                        to="/cart"
                        className="relative bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"

                    >
                        🛒 Keranjang
                        {cart.length > 0 && (

                            <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white px-2 py-0.5 rounded-full">

                                {cart.length}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </header>
    );
}