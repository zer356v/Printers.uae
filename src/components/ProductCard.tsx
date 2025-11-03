import { Link } from "react-router-dom";
import { ShoppingCart, GitCompare, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/data/products";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToCompare: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart, onAddToCompare }: ProductCardProps) => {
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleAddToCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCompare(product);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-square bg-gradient-to-br from-secondary/20 to-secondary/5 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-2 left-2 flex flex-col gap-2">
            {!product.inStock && (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
            {product.isNew && (
              <Badge className="bg-green-500 text-white hover:bg-green-600">NEW</Badge>
            )}
            {product.isBestSeller && (
              <Badge className="bg-primary text-primary-foreground">Best Seller</Badge>
            )}
            {product.isTrending && (
              <Badge className="bg-accent text-accent-foreground">🔥 Trending</Badge>
            )}
          </div>
          {product.originalPrice && (
            <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground font-bold text-sm px-3 py-1">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </Badge>
          )}
        </div>
        
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center gap-1 mb-1">
            <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-0.5 rounded text-xs font-medium">
              <Star className="w-3 h-3 fill-current" />
              <span>{product.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews})</span>
          </div>

          <h3 className="font-medium text-sm mb-1 line-clamp-2 text-card-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          <p className="text-xs text-muted-foreground mb-2">{product.brand}</p>

          <div className="flex flex-wrap gap-1 mb-3">
            <Badge variant="outline" className="text-xs">{product.dpi}</Badge>
            <Badge variant="outline" className="text-xs">{product.printWidth}</Badge>
          </div>

          <div className="mt-auto">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-2xl font-bold text-card-foreground">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                size="sm"
              >
                <ShoppingCart className="w-4 h-4 mr-1" />
                Add to Cart
              </Button>
              <Button
                onClick={handleAddToCompare}
                variant="outline"
                size="sm"
                className="px-3"
              >
                <GitCompare className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
