import CategoryCard from './CategoryCard';

const CATEGORIES = [
    { name: 'Vegetables & Fruits', slug: 'vegetables-fruits', subtitle: 'Fresh daily', color: 'bg-green-50' },
    { name: 'Dairy Products', slug: 'dairy-products', subtitle: 'Milk, Curd & more', color: 'bg-blue-50' },
    { name: 'Snacks & Drinks', slug: 'snacks-drinks', subtitle: 'Chips, Juices', color: 'bg-orange-50' },
    { name: 'Bakery', slug: 'bakery', subtitle: 'Bread, Buns', color: 'bg-yellow-50' },
    { name: 'Household Essentials', slug: 'household', subtitle: 'Cleaning & more', color: 'bg-purple-50' },
];

export default function CategoryGrid() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 pb-4">
            {CATEGORIES.map((cat) => (
                <CategoryCard
                    key={cat.slug}
                    name={cat.name}
                    slug={cat.slug}
                    subtitle={cat.subtitle}
                    imageColor={cat.color}
                />
            ))}
        </div>
    );
}
