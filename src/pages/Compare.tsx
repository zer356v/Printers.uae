import { Link } from "react-router-dom";
import { X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/data/products";
import { useToast } from "@/hooks/use-toast";

interface CompareProps {
  compareList: Product[];
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function Compare({ compareList, onRemove, onAddToCart }: CompareProps) {
  const { toast } = useToast();

  if (compareList.length === 0) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">No products to compare</h1>
        <p className="text-muted-foreground mb-6">Add products to compare their specifications</p>
        <Link to="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  const allSpecs = Array.from(
    new Set(compareList.flatMap(p => Object.keys(p.specifications)))
  );

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Compare Products</h1>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border border-border bg-secondary/20 p-4 text-left font-semibold w-48">
                Feature
              </th>
              {compareList.map(product => (
                <th key={product.id} className="border border-border bg-card p-4 min-w-[280px]">
                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute -top-2 -right-2"
                      onClick={() => onRemove(product.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-32 h-32 object-contain mx-auto mb-4"
                      />
                    </Link>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-semibold mb-2 hover:text-primary">{product.name}</h3>
                    </Link>
                    <Badge variant="outline" className="mb-2">{product.brand}</Badge>
                    <p className="text-xl font-bold mb-3">₹{product.price.toLocaleString()}</p>
                    <Button
                      onClick={() => {
                        onAddToCart(product);
                        toast({
                          title: "Added to cart",
                          description: `${product.name} has been added to your cart.`,
                        });
                      }}
                      disabled={!product.inStock}
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                      size="sm"
                    >
                      <ShoppingCart className="w-4 h-4 mr-1" />
                      Add to Cart
                    </Button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border bg-secondary/20 p-4 font-medium">Price</td>
              {compareList.map(product => (
                <td key={product.id} className="border border-border bg-card p-4 text-center">
                  <div className="text-xl font-bold">₹{product.price.toLocaleString()}</div>
                  {product.originalPrice && (
                    <div className="text-sm text-muted-foreground line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </div>
                  )}
                </td>
              ))}
            </tr>
            <tr>
              <td className="border border-border bg-secondary/20 p-4 font-medium">Rating</td>
              {compareList.map(product => (
                <td key={product.id} className="border border-border bg-card p-4 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="font-medium">{product.rating}</span>
                    <span className="text-muted-foreground">({product.reviews})</span>
                  </div>
                </td>
              ))}
            </tr>
            <tr>
              <td className="border border-border bg-secondary/20 p-4 font-medium">Availability</td>
              {compareList.map(product => (
                <td key={product.id} className="border border-border bg-card p-4 text-center">
                  <Badge variant={product.inStock ? "default" : "destructive"}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </Badge>
                </td>
              ))}
            </tr>
            <tr>
              <td className="border border-border bg-secondary/20 p-4 font-medium">Connectivity</td>
              {compareList.map(product => (
                <td key={product.id} className="border border-border bg-card p-4">
                  <div className="flex flex-wrap gap-1 justify-center">
                    {product.connectivity.map(conn => (
                      <Badge key={conn} variant="secondary" className="text-xs">
                        {conn}
                      </Badge>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
            {allSpecs.map(spec => (
              <tr key={spec}>
                <td className="border border-border bg-secondary/20 p-4 font-medium">{spec}</td>
                {compareList.map(product => (
                  <td key={product.id} className="border border-border bg-card p-4 text-center">
                    {product.specifications[spec] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
