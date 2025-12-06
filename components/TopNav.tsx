"use client";

import { useCart } from '@/context/CartContext';
import { Search, User } from 'lucide-react'; // Removed ShoppingCart icon to avoid confusion/clutter with bottom bar, or I can keep it as just a badge.
// User said "Keep my current header (logo, search bar, profile icon)".
// The ORIGINAL header didn't have a cart icon.
// I added it in Step 234.
// So removing it restores the "current header" state requested in the strict prompt ("Do not delete or radically change...").
import Link from 'next/link';

export default function TopNav() {
    // We don't need cart context here anymore if we aren't showing the icon/badge in header.
    // If we want to show badge: const { items } = useCart(); const count = items.reduce...
    // But to be safe and clean, I'll revert to the basic header which is less error prone and matches "Do not change layout".

    return (
        <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50 shadow-sm transition-all duration-300">
            <div className="flex items-center justify-between px-4 py-3 max-w-2xl mx-auto gap-4">
                <Link href="/" className="font-bold text-xl text-green-600 tracking-tight flex-shrink-0">
                    Blinkit Clone
                </Link>

                <div className="flex-1 max-w-xs">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <User className="h-6 w-6 text-gray-700" />
                    </button>
                </div>
            </div>
        </div>
    );
}
