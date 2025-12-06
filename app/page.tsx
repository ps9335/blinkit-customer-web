import CategoryGrid from "@/components/CategoryGrid";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 pt-4 pb-8 max-w-2xl mx-auto w-full">
      {/* Hero Section */}
      <div className="px-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
          Order from nearby stores <br />
          <span className="text-green-600">under 3 km</span>
        </h1>
      </div>

      {/* Categories */}
      <div className="flex flex-col gap-4">
        <CategoryGrid />
      </div>
    </div>
  );
}
