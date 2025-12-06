export interface Category {
    name: string;
    slug: string;
    subtitle?: string;
    color: string;
}

export interface Product {
    id: string; // Changed to string
    name: string;
    description: string; // Added description
    price: number;
    unit: string;
    image: string;
    category: string;
}

export const CATEGORIES: Category[] = [
    { name: 'Vegetables & Fruits', slug: 'vegetables-fruits', subtitle: 'Fresh daily', color: 'bg-green-50' },
    { name: 'Dairy Products', slug: 'dairy-products', subtitle: 'Milk, Curd & more', color: 'bg-blue-50' },
    { name: 'Snacks & Drinks', slug: 'snacks-drinks', subtitle: 'Chips, Juices', color: 'bg-orange-50' },
    { name: 'Bakery', slug: 'bakery', subtitle: 'Bread, Buns', color: 'bg-yellow-50' },
    { name: 'Household Essentials', slug: 'household', subtitle: 'Cleaning & more', color: 'bg-purple-50' },
];

export const PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Tomatoes",
        description: "Fresh red tomatoes",
        price: 38,
        unit: "1 kg",
        image: "https://via.placeholder.com/150",
        category: "vegetables-fruits"
    },
    {
        id: "2",
        name: "Potatoes",
        description: "New harvest potatoes",
        price: 25,
        unit: "1 kg",
        image: "https://via.placeholder.com/150",
        category: "vegetables-fruits"
    },
    {
        id: "3",
        name: "Onions",
        description: "Dry onions",
        price: 30,
        unit: "1 kg",
        image: "https://via.placeholder.com/150",
        category: "vegetables-fruits"
    },
    {
        id: "4",
        name: "Green Chilli",
        description: "Spicy green chilli",
        price: 15,
        unit: "200 g",
        image: "https://via.placeholder.com/150",
        category: "vegetables-fruits"
    },
    {
        id: "5",
        name: "Milk Packet",
        description: "Toned fresh milk",
        price: 56,
        unit: "1 litre",
        image: "https://via.placeholder.com/150",
        category: "dairy-products"
    },
    {
        id: "6",
        name: "Curd",
        description: "Thick creamy curd",
        price: 40,
        unit: "400 g",
        image: "https://via.placeholder.com/150",
        category: "dairy-products"
    },
    {
        id: "7",
        name: "Paneer",
        description: "Fresh malai paneer",
        price: 90,
        unit: "200 g",
        image: "https://via.placeholder.com/150",
        category: "dairy-products"
    },
    {
        id: "8",
        name: "Potato Chips",
        description: "Salted potato chips",
        price: 20,
        unit: "50 g",
        image: "https://via.placeholder.com/150",
        category: "snacks-drinks"
    },
    {
        id: "9",
        name: "Fruit Juice",
        description: "Mixed fruit juice",
        price: 100,
        unit: "1 litre",
        image: "https://via.placeholder.com/150",
        category: "snacks-drinks"
    },
    {
        id: "10",
        name: "Cola",
        description: "Carbonated soft drink",
        price: 45,
        unit: "750 ml",
        image: "https://via.placeholder.com/150",
        category: "snacks-drinks"
    },
    {
        id: "11",
        name: "White Bread",
        description: "Freshly baked bread",
        price: 45,
        unit: "1 pack",
        image: "https://via.placeholder.com/150",
        category: "bakery"
    },
    {
        id: "12",
        name: "Dish Soap",
        description: "Lemon liquid soap",
        price: 120,
        unit: "500 ml",
        image: "https://via.placeholder.com/150",
        category: "household"
    }
];

export function getCategoryBySlug(slug: string): Category | undefined {
    return CATEGORIES.find(c => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
    return PRODUCTS.filter(p => p.category === slug);
}
