"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartBar() {
    const { cart, subtotal } = useCart();

    if (cart.length === 0) return null;

    return (
        <div
            style={{
                position: "fixed",
                bottom: 0,
                width: "100%",
                padding: "16px",
                background: "#fff",
                borderTop: "1px solid #ddd",
                display: "flex",
                justifyContent: "space-between",
                zIndex: 1000,
            }}
        >
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <p style={{ fontWeight: 'bold', fontSize: '14px', margin: 0 }}>{cart.length} items</p>
                <p style={{ fontWeight: 'bold', fontSize: '16px', margin: 0 }}>₹{subtotal}</p>
            </div>
            <Link
                href="/checkout"
                style={{
                    fontWeight: 'bold',
                    background: '#0c831f', // Blinkit green
                    color: '#fff',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                Proceed to Checkout
            </Link>
        </div>
    );
}
