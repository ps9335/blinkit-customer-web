"use client";

import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function CartBar() {
    const { items, subtotal } = useCart();
    const [isExpanded, setIsExpanded] = useState(false);

    if (items.length === 0) return null;

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.1)] border-t border-gray-100">
            {/* Toggle Handle */}
            <div
                className="flex justify-center p-1 cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                {isExpanded ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronUp size={16} className="text-gray-400" />}
            </div>

            <div className="max-w-4xl mx-auto px-4 pb-4">
                {/* Scrollable List Area - toggled */}
                {isExpanded && (
                    <div className="max-h-48 overflow-y-auto mb-4 border-b border-gray-100 pb-2">
                        {items.map(item => (
                            <div key={item.id} className="flex justify-between items-center py-2 text-sm border-b border-gray-50 last:border-0">
                                <div>
                                    <span className="font-semibold text-gray-800">{item.name}</span>
                                    <span className="text-gray-500 text-xs ml-2">
                                        {item.quantity} x {item.price} = ₹{item.price * item.quantity}
                                    </span>
                                </div>
                                <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Main Bar Content */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                        {/* Text: Cart (X items) • ₹YYY */}
                        <span className="text-sm font-bold text-gray-900">
                            Cart ({totalItems} items) • ₹{subtotal}
                        </span>
                        {!isExpanded && (
                            <span className="text-xs text-green-600 font-medium cursor-pointer" onClick={() => setIsExpanded(true)}>
                                View Details
                            </span>
                        )}
                    </div>

                    <Link
                        href="/cart"
                        className="bg-green-600 text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-green-700 transition-colors shadow-sm"
                    >
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
}
