"use client";

import { useCart } from "@/context/CartContext";

export default function CartSpacer() {
    const { cart } = useCart();

    if (cart.length === 0) return null;

    return <div style={{ height: "100px" }} />;
}
