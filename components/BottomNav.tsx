import { Home, LayoutGrid, ShoppingCart, ShoppingBag, User } from 'lucide-react';
import Link from 'next/link';

export default function BottomNav() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 pb-safe">
            <div className="flex items-center justify-around px-2 py-3 max-w-2xl mx-auto">
                <Link href="/" className="flex flex-col items-center gap-1 p-2 text-green-600">
                    <Home className="h-6 w-6" />
                    <span className="text-[10px] font-medium">Home</span>
                </Link>

                <Link href="/categories" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-green-600 transition-colors">
                    <LayoutGrid className="h-6 w-6" />
                    <span className="text-[10px] font-medium">Categories</span>
                </Link>

                <Link href="/cart" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-green-600 transition-colors">
                    <ShoppingCart className="h-6 w-6" />
                    <span className="text-[10px] font-medium">Cart</span>
                </Link>

                <Link href="/orders" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-green-600 transition-colors">
                    <ShoppingBag className="h-6 w-6" />
                    <span className="text-[10px] font-medium">Orders</span>
                </Link>

                <Link href="/profile" className="flex flex-col items-center gap-1 p-2 text-gray-500 hover:text-green-600 transition-colors">
                    <User className="h-6 w-6" />
                    <span className="text-[10px] font-medium">Profile</span>
                </Link>
            </div>
        </div>
    );
}
