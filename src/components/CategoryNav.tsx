import { Link } from "react-router-dom";
import { Printer, Tag, Barcode, Package } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  count: number;
  gradient: string;
}

const categories: Category[] = [
  {
    id: 'label',
    name: 'Label Printers',
    icon: Tag,
    count: 45,
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    id: 'thermal',
    name: 'Thermal Printers',
    icon: Printer,
    count: 32,
    gradient: 'from-orange-500 to-orange-600',
  },
  {
    id: 'barcode',
    name: 'Barcode Printers',
    icon: Barcode,
    count: 28,
    gradient: 'from-green-500 to-green-600',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    icon: Package,
    count: 67,
    gradient: 'from-purple-500 to-purple-600',
  },
];

export const CategoryNav = () => {
  return (
    <div className="mb-8">
      <h2 className="font-heading text-2xl font-bold mb-4 text-foreground">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group"
            >
              <div className={`relative bg-gradient-to-br ${category.gradient} rounded-xl p-6 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8" />
                <div className="relative z-10">
                  <Icon className="h-8 w-8 text-white mb-3" />
                  <h3 className="font-semibold text-white text-lg mb-1">
                    {category.name}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {category.count} Products
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
