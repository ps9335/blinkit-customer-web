"use client";

import React, { createContext, useContext, useState } from "react";

export const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<any[]>([]);

    function addToCart(product: any) {
        setCart((prevCart) => {
            const exists = prevCart.find((item) => item.id === product.id);

            if (exists) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevCart, { ...product, quantity: 1 }];
        });
    }

    function increase(productId: string) {
        setCart((prev) =>
            prev.map((p) =>
                p.id === productId ? { ...p, quantity: p.quantity + 1 } : p
            )
        );
    }

    function decrease(productId: string) {
        setCart((prev) =>
            prev
                .map((p) =>
                    p.id === productId ? { ...p, quantity: p.quantity - 1 } : p
                )
                .filter((p) => p.quantity > 0)
        );
    }

    function clearCart() {
        setCart([]);
    }

    const subtotal = cart.reduce(
        (total, item) => total + item.quantity * item.price,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                increase,
                decrease,
                clearCart,
                subtotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
