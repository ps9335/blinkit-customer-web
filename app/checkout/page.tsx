"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CheckoutPage() {
    const { cart, subtotal, clearCart } = useCart();
    const [orderPlaced, setOrderPlaced] = useState(false);
    const DELIVERY_FEE = 20;

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setOrderPlaced(true);
            clearCart();
        }, 500);
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-gray-50">
                <div className="mb-4 text-green-600">
                    <svg
                        className="w-16 h-16 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Order placed successfully!</h1>
                <p className="text-gray-600 mb-8">(Dummy checkout only)</p>
                <Link
                    href="/"
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
                <p className="text-gray-500 mb-4">Your cart is empty.</p>
                <Link
                    href="/"
                    className="text-green-600 font-bold hover:underline"
                >
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white sticky top-0 z-40 px-4 py-3 border-b border-gray-100 shadow-sm flex items-center gap-3">
                <Link href="/" className="p-1.5 -ml-1.5 hover:bg-gray-50 rounded-full transition-colors">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <h1 className="text-lg font-bold text-gray-900 leading-none">Checkout</h1>
            </div>

            <div className="max-w-3xl mx-auto p-4 flex flex-col gap-6">

                {/* Cart Items */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold mb-4 text-gray-800">Your Items</h2>
                    <div className="flex flex-col gap-4">
                        {cart.map((item: any) => (
                            <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                <div className="flex flex-col">
                                    <span className="font-medium text-gray-900">{item.name}</span>
                                    <span className="text-sm text-gray-500">{item.unit}</span>
                                    <span className="text-xs text-gray-400">Qty: {item.quantity} x ₹{item.price}</span>
                                </div>
                                <span className="font-bold text-gray-900">₹{item.quantity * item.price}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bill Summary */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold mb-4 text-gray-800">Bill Details</h2>
                    <div className="flex flex-col gap-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Delivery Fee</span>
                            <span>₹{DELIVERY_FEE}</span>
                        </div>
                        <div className="border-t border-gray-100 my-2"></div>
                        <div className="flex justify-between font-bold text-base text-gray-900">
                            <span>Total Amount</span>
                            <span>₹{subtotal + DELIVERY_FEE}</span>
                        </div>
                    </div>
                </div>

                {/* Delivery Form */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold mb-4 text-gray-800">Delivery Details</h2>
                    <form id="checkout-form" onSubmit={handlePlaceOrder} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input type="text" required className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500" placeholder="John Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input type="tel" required className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500" placeholder="9876543210" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                            <textarea required className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500" rows={3} placeholder="Full address"></textarea>
                        </div>

                        {/* Payment Method */}
                        <div>
                            <span className="block text-sm font-medium text-gray-700 mb-2">Payment Method</span>
                            <div className="flex flex-col gap-2">
                                <label className="flex items-center gap-2 border border-green-200 bg-green-50 rounded-lg px-3 py-2 cursor-pointer">
                                    <input type="radio" name="payment" defaultChecked className="text-green-600 focus:ring-green-500" />
                                    <span className="text-sm font-medium text-gray-900">Cash on Delivery</span>
                                </label>
                                <label className="flex items-center gap-2 border border-gray-200 bg-gray-50 rounded-lg px-3 py-2 opacity-60 cursor-not-allowed">
                                    <input type="radio" name="payment" disabled className="text-gray-400" />
                                    <span className="text-sm font-medium text-gray-500">Online Payment (Coming Soon)</span>
                                </label>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {/* Sticky Bottom Place Order Button */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 shadow-lg z-50">
                <button
                    type="submit"
                    form="checkout-form"
                    className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-colors shadow-md text-lg"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
}
