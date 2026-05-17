import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    return (

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-xl transition transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700">

            <Link to={`/product/${product.id}`}>

                <div className="w-full h-48 flex items-center justify-center mb-4 overflow-hidden rounded-md">

                    <img
                        src={product.image}
                        alt={product.title}
                        className="object-contain h-full hover:scale-105 transition"
                    />
                </div>
                <h3 className="font-semibold dark:text-white line-clamp-2">
                    {product.title}
                </h3>
                {/* === HARGA DALAM DOLLAR (USD) === */}
                <p className="mt-2 text-blue-600 dark:text-blue-400 font-bold text-lg">
                    ${product.price}
                </p>
            </Link>
            <button
                onClick={() => addToCart(product)}

                className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Tambah ke Keranjang
            </button>
        </div>
    );
}