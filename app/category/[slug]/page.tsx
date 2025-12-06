import { getCategoryBySlug, getProductsByCategory } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const category = getCategoryBySlug(slug);
    const products = getProductsByCategory(slug);

    if (!category) {
        notFound();
    }

    return (
        <div className="flex flex-col gap-4 min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white sticky top-16 z-40 px-4 py-3 border-b border-gray-100 shadow-sm flex items-center gap-3">
                <Link href="/" className="p-1.5 -ml-1.5 hover:bg-gray-50 rounded-full transition-colors">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <div>
                    <h1 className="text-lg font-bold text-gray-900 leading-none">
                        {category.name}
                    </h1>
                    {category.subtitle && (
                        <span className="text-xs text-gray-500 font-medium">{category.subtitle}</span>
                    )}
                </div>
            </div>

            {/* Products Grid */}
            <div className="px-4">
                {products.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <span className="text-4xl mb-2">🤷‍♂️</span>
                        <p className="text-sm">No products available for this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
