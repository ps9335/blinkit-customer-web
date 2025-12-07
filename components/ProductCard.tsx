"use client";

/* eslint-disable @next/next/no-img-element */
import { Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { Minus, Plus } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart, increase, decrease, cart } = useCart();

    // Check global state
    // Ensure we handle potential type mismatches by converting both to string if needed, though they should be strings
    const itemInCart = cart.find((c: any) => String(c.id) === String(product.id));
    const quantity = itemInCart ? itemInCart.quantity : 0;

    const handleAdd = () => {
        addToCart(product);
    };

    const handleIncrement = () => {
        increase(product.id);
    };

    const handleDecrement = () => {
        decrease(product.id);
    };

    return (
        <div className="flex flex-col bg-white border border-gray-100 rounded-lg shadow-sm p-3 hover:shadow-md transition-shadow h-full">
            <div className="w-full aspect-square mb-2 overflow-hidden rounded-md flex items-center justify-center bg-gray-50 relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                    loading="lazy"
                />
            </div>

            <div className="flex flex-col flex-1 justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-tight mb-1">
                        {product.name}
                    </h3>
                    <p className="text-[10px] text-gray-500 font-medium mb-1">{product.unit}</p>
                </div>

                <div className="flex items-center justify-between mt-2 pt-2 top-border border-gray-50">
                    <span className="text-sm font-bold text-gray-900">
                        ₹{product.price}
                    </span>

                    {quantity === 0 ? (
                        <button
                            onClick={handleAdd}
                            className="bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 rounded-lg px-4 py-1.5 text-xs font-bold transition-all active:scale-95"
                        >
                            ADD
                        </button>
                    ) : (
                        <div className="flex items-center bg-green-600 text-white rounded-lg shadow-sm h-[32px] overflow-hidden">
                            <button
                                onClick={handleDecrement}
                                className="px-3 h-full hover:bg-green-700 flex items-center justify-center transition-colors active:bg-green-800"
                            >
                                <Minus size={14} strokeWidth={3} />
                            </button>
                            <span className="text-xs font-bold px-1 min-w-[20px] text-center select-none">
                                {quantity}
                            </span>
                            <button
                                onClick={handleIncrement}
                                className="px-3 h-full hover:bg-green-700 flex items-center justify-center transition-colors active:bg-green-800"
                            >
                                <Plus size={14} strokeWidth={3} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
