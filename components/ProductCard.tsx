"use client";

/* eslint-disable @next/next/no-img-element */
import { Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { Minus, Plus } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    // Destructure specifically asked methods
    const { items, addItem, updateQuantity } = useCart();

    // Check global state
    const cartItem = items.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleAdd = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price
        }, 1);
    };

    const handleIncrement = () => {
        updateQuantity(product.id, quantity + 1);
    };

    const handleDecrement = () => {
        updateQuantity(product.id, quantity - 1);
    };

    return (
        <div className="flex flex-col bg-white border border-gray-100 rounded-lg shadow-sm p-3 hover:shadow-md transition-shadow">
            <div className="w-full aspect-square mb-2 overflow-hidden rounded-md flex items-center justify-center bg-gray-50">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                />
            </div>

            <div className="flex flex-col flex-1">
                <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-tight mb-1">
                        {product.name}
                    </h3>
                    <p className="text-[10px] text-gray-500 font-medium mb-1">{product.unit}</p>
                    <p className="text-[10px] text-gray-400 line-clamp-1">{product.description}</p>
                </div>

                <div className="flex items-center justify-between mt-3">
                    <span className="text-sm font-bold text-gray-900">
                        ₹{product.price}
                    </span>

                    {quantity === 0 ? (
                        <button
                            onClick={handleAdd}
                            className="flex items-center justify-center bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors"
                        >
                            ADD
                        </button>
                    ) : (
                        <div className="flex items-center bg-green-600 text-white rounded-lg overflow-hidden shadow-sm h-[30px]">
                            <button
                                onClick={handleDecrement}
                                className="px-2 h-full hover:bg-green-700 flex items-center justify-center transition-colors"
                            >
                                <Minus size={12} strokeWidth={3} />
                            </button>
                            <span className="text-xs font-bold px-1 min-w-[20px] text-center select-none">
                                {quantity}
                            </span>
                            <button
                                onClick={handleIncrement}
                                className="px-2 h-full hover:bg-green-700 flex items-center justify-center transition-colors"
                            >
                                <Plus size={12} strokeWidth={3} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
