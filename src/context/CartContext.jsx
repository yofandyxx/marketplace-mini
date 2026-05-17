import React, { createContext, useContext, useEffect, useState } from "react";
import { loadCart, saveCart } from "../utils/storage";
const CartContext = createContext();
export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => loadCart() || []);
    // Simpan ke localStorage setiap ada perubahan cart
    useEffect(() => {
        saveCart(cart);
    }, [cart]);
    // ============= ADD TO CART =============
    function addToCart(product, quantity = 1) {
        setCart((prev) => {
            const idx = prev.findIndex((i) => i.id === product.id);
            if (idx > -1) {
                const next = [...prev];
                next[idx] = {
                    ...next[idx],
                    quantity: next[idx].quantity + quantity,
                };
                return next;
            }
            return [...prev, { ...product, quantity }];
        });
    }
    // ============= UPDATE QUANTITY (DIPERBAIKI) =============
    function updateQuantity(productId, quantity) {
        setCart((prev) =>
            prev
                .map((item) =>
                    item.id === productId
                        ? { ...item, quantity: Math.max(1, quantity) } // minimal quantity 1
                        : item
                )
                .filter(Boolean)
        );
    }
    // ============= REMOVE ITEM =============
    function removeFromCart(productId) {
        setCart((prev) => prev.filter((item) => item.id !== productId));
    }
    // ============= CLEAR CART =============
    function clearCart() {
        setCart([]);
    }
    // ============= TOTAL PERHITUNGAN =============
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart,
                total,
                itemsCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
export function useCart() {
    return useContext(CartContext);
}