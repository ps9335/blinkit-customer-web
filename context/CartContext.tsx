"use client";

import React, {
    createContext,
    useContext,
    useReducer,
    ReactNode,
} from "react";

export type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
};

type CartState = {
    items: CartItem[];
};

type CartAction =
    | {
        type: "ADD_ITEM";
        payload: { id: string; name: string; price: number; quantity: number };
    }
    | { type: "UPDATE_QTY"; payload: { id: string; quantity: number } }
    | { type: "CLEAR" };

type CartContextValue = {
    items: CartItem[];
    subtotal: number;
    addItem: (item: { id: string; name: string; price: number }, quantity?: number) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "ADD_ITEM": {
            const { id, name, price, quantity } = action.payload;
            const existing = state.items.find((i) => i.id === id);

            if (existing) {
                // increase quantity
                return {
                    items: state.items.map((i) =>
                        i.id === id ? { ...i, quantity: i.quantity + quantity } : i
                    ),
                };
            }

            return {
                items: [...state.items, { id, name, price, quantity }],
            };
        }

        case "UPDATE_QTY": {
            const { id, quantity } = action.payload;

            if (quantity <= 0) {
                return {
                    items: state.items.filter((i) => i.id !== id),
                };
            }

            return {
                items: state.items.map((i) =>
                    i.id === id ? { ...i, quantity } : i
                ),
            };
        }

        case "CLEAR":
            return { items: [] };

        default:
            return state;
    }
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    const addItem: CartContextValue["addItem"] = (item, quantity = 1) => {
        dispatch({
            type: "ADD_ITEM",
            payload: { ...item, quantity },
        });
    };

    const updateQuantity: CartContextValue["updateQuantity"] = (id, quantity) => {
        dispatch({ type: "UPDATE_QTY", payload: { id, quantity } });
    };

    const clear = () => dispatch({ type: "CLEAR" });

    const subtotal = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{ items: state.items, subtotal, addItem, updateQuantity, clear }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used inside <CartProvider>");
    }
    return ctx;
};
