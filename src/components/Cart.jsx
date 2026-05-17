import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Cart() {
    const { cart, updateQuantity, removeFromCart, total } = useCart();
    const navigate = useNavigate();
    if (cart.length === 0)
        return (
            <div className="max-w-4xl mx-auto text-center py-20">
                <h2 className="text-3xl font-bold dark:text-white">Keranjang Kosong</h2>
                <p className="text-gray-500 mt-2 dark:text-gray-300">
                    Yuk pilih produk terbaik untuk Anda!
                </p>
                <Link
                    to="/"
                    className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow"
                >
                    Kembali Belanja
                </Link>
            </div>
        );
    return (
        <div className="max-w-6xl mx-auto p-6">
            <h2 className="text-3xl font-bold mb-8 dark:text-white">
                Keranjang Belanja
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LIST PRODUK */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex gap-4 items-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"

                        >
                            <img
                                src={item.image}
                                className="w-20 h-20 object-contain rounded-lg shadow"
                            />
                            <div className="flex-1">
                                <h3 className="font-semibold dark:text-white">{item.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    ${item.price.toFixed(2)}
                                </p>
                                {/* QUANTITY */}
                                <div className="flex items-center gap-3 mt-3">
                                    <button
                                        onClick={() =>
                                            updateQuantity(item.id, Math.max(1, item.quantity - 1))
                                        }
                                        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"

                                    >
                                        -
                                    </button>
                                    <span className="font-semibold dark:text-white">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"

                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                            {/* SUBTOTAL */}
                            <div className="text-lg font-bold dark:text-white w-32 text-right">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                            {/* BUTTON DELETE */}
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 text-sm hover:underline"
                            >
                                Hapus
                            </button>
                        </div>
                    ))}
                </div>
                {/* SIDEBAR TOTAL */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 h-fit sticky top-24">
                    <h3 className="text-xl font-bold dark:text-white mb-4">
                        Ringkasan Belanja
                    </h3>

                    <div className="flex justify-between text-gray-700 dark:text-gray-300 mb-
2">

                        <span>Total Item</span>
                        <span>{cart.reduce((s, i) => s + i.quantity, 0)}</span>
                    </div>
                    <div className="flex justify-between text-2xl font-bold dark:text-white

mt-4">

                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={() => navigate("/checkout")}

                        className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition shadow-lg">
                        Lanjutkan Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}