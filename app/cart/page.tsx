"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function CartPage() {
    const { items, subtotal, updateQuantity, clear } = useCart();
    const [orderPlaced, setOrderPlaced] = useState(false);

    // Hydration check effectively... or just empty state handling
    if (items.length === 0 && !orderPlaced) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
                <div className="bg-white p-8 rounded-xl shadow-sm text-center max-w-md w-full border border-gray-100">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
                        alt="Empty Cart"
                        className="w-24 h-24 mx-auto mb-4 opacity-50"
                    />
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
                    <p className="text-gray-500 mb-6">Looks like you haven&apos;t added anything yet.</p>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors w-full"
                    >
                        Start Shopping
                    </Link>
                </div>
            </div>
        );
    }

    const handlePlaceOrder = () => {
        setOrderPlaced(true);
        clear();
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
                <div className="bg-white p-8 rounded-xl shadow-sm text-center max-w-md w-full border border-green-100">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="text-green-600 w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h2>
                    <p className="text-gray-600 mb-6">
                        Your order has been successfully placed. It will be delivered shortly.
                    </p>
                    <Link
                        href="/"
                        className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors w-full"
                        onClick={() => setOrderPlaced(false)}
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-10 px-4 py-4 flex items-center gap-3">
                <Link href="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <ArrowLeft size={20} className="text-gray-700" />
                </Link>
                <h1 className="text-lg font-bold text-gray-800">Checkout</h1>
            </div>

            <div className="max-w-3xl mx-auto p-4 space-y-4">
                {/* Items List */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="font-bold text-gray-700 text-sm uppercase tracking-wide">Order Summary</h2>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {items.map((item) => (
                            <div key={item.id} className="p-4 flex justify-between items-center bg-white">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                    <p className="text-sm text-gray-500">₹{item.price} x {item.quantity}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center bg-green-50 border border-green-100 rounded-lg h-8">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="px-3 h-full text-green-700 hover:bg-green-100 font-bold rounded-l-lg transition-colors"
                                        >
                                            -
                                        </button>
                                        <span className="text-sm font-bold w-6 text-center text-green-800">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="px-3 h-full text-green-700 hover:bg-green-100 font-bold rounded-r-lg transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span className="font-bold text-gray-900 min-w-[60px] text-right">
                                        ₹{item.price * item.quantity}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bill Details */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h3 className="font-bold text-gray-800 mb-4 text-sm">Bill Details</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Item Total</span>
                            <span>₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Delivery Fee</span>
                            <span className="text-green-600">FREE</span>
                        </div>
                        <div className="border-t border-dashed border-gray-200 my-2 pt-2 flex justify-between font-bold text-gray-900 text-base">
                            <span>To Pay</span>
                            <span>₹{subtotal}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer / Place Order */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-[0_-4px_16px_rgba(0,0,0,0.05)] z-20">
                <div className="max-w-3xl mx-auto flex gap-4 items-center">
                    <div className="flex-1">
                        <p className="text-xs text-gray-500 uppercase font-semibold">Total</p>
                        <p className="text-xl font-bold text-gray-900">₹{subtotal}</p>
                    </div>
                    <button
                        onClick={handlePlaceOrder}
                        className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-green-700 active:scale-[0.98] transition-all shadow-lg shadow-green-200 flex-[2]"
                    >
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}
