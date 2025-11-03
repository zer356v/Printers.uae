import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";

interface FeaturedSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllLink?: string;
  onAddToCart: (product: Product) => void;
  onAddToCompare: (product: Product) => void;
}

export const FeaturedSection = ({
  title,
  subtitle,
  products,
  viewAllLink,
  onAddToCart,
  onAddToCompare,
}: FeaturedSectionProps) => {
  if (products.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-1">
            {title}
          </h2>
          {subtitle && (
            <p className="text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {viewAllLink && (
          <Link to={viewAllLink}>
            <Button variant="ghost" className="group">
              View All
              <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.slice(0, 5).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onAddToCompare={onAddToCompare}
          />
        ))}
      </div>
    </div>
  );
};
