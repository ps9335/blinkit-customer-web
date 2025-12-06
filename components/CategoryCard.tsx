import Link from 'next/link';

interface CategoryCardProps {
    name: string;
    slug: string;
    subtitle?: string;
    imageColor?: string; // Tailwind bg class for placeholder
}

export default function CategoryCard({ name, slug, subtitle, imageColor = 'bg-gray-100' }: CategoryCardProps) {
    return (
        <Link href={`/category/${slug}`} className="group flex flex-col items-center text-center gap-3 p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full ${imageColor} flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300`}>
                {/* Placeholder for image */}
                <span className="text-3xl opacity-30 select-none">🖼️</span>
            </div>
            <div className="flex flex-col gap-0.5">
                <span className="text-sm sm:text-base font-semibold text-gray-800 leading-tight group-hover:text-green-700 transition-colors">
                    {name}
                </span>
                {subtitle && (
                    <span className="text-[10px] sm:text-xs text-gray-500 font-medium line-clamp-1">
                        {subtitle}
                    </span>
                )}
            </div>
        </Link>
    );
}
