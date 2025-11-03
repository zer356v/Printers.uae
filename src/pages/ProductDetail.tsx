import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, GitCompare, Star, Download, Wifi, Usb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Product, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useToast } from "@/hooks/use-toast";

interface ProductDetailProps {
  onAddToCart: (product: Product) => void;
  onAddToCompare: (product: Product) => void;
}

export default function ProductDetail({ onAddToCart, onAddToCompare }: ProductDetailProps) {
  const { id } = useParams();
  const { toast } = useToast();
  const product = products.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link to="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    );
  }

  const similarProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container py-6">
      <Link to="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Image Gallery */}
        <div>
          <div className="bg-secondary/20 rounded-lg p-8 mb-4 aspect-square flex items-center justify-center">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`border-2 rounded-lg p-2 aspect-square ${
                  selectedImage === idx ? 'border-primary' : 'border-border'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline">{product.brand}</Badge>
            {!product.inStock && (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
          </div>

          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-1 rounded">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-medium">{product.rating}</span>
            </div>
            <span className="text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-bold">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
                <Badge className="bg-accent text-accent-foreground">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </Badge>
              </>
            )}
          </div>

          <p className="text-muted-foreground mb-6">{product.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {product.connectivity.map(conn => (
              <Badge key={conn} variant="secondary" className="flex items-center gap-1">
                {conn === 'WiFi' ? <Wifi className="w-3 h-3" /> : <Usb className="w-3 h-3" />}
                {conn}
              </Badge>
            ))}
          </div>

          <div className="flex gap-3 mb-6">
            <Button
              onClick={() => {
                onAddToCart(product);
                toast({
                  title: "Added to cart",
                  description: `${product.name} has been added to your cart.`,
                });
              }}
              disabled={!product.inStock}
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>
            <Button
              onClick={() => onAddToCompare(product)}
              variant="outline"
              className="h-12 px-6"
            >
              <GitCompare className="w-5 h-5 mr-2" />
              Compare
            </Button>
          </div>

          {product.datasheetUrl && (
            <Button variant="outline" className="w-full" asChild>
              <a href={product.datasheetUrl} download>
                <Download className="w-4 h-4 mr-2" />
                Download Datasheet
              </a>
            </Button>
          )}
        </div>
      </div>

      <Separator className="my-8" />

      {/* Specifications */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Specifications</h2>
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <tbody>
              {Object.entries(product.specifications).map(([key, value], idx) => (
                <tr key={key} className={idx % 2 === 0 ? 'bg-secondary/20' : ''}>
                  <td className="px-6 py-4 font-medium text-sm">{key}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Features */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Key Features</h2>
        <ul className="grid md:grid-cols-2 gap-3">
          {product.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <>
          <Separator className="my-8" />
          <div>
            <h2 className="text-2xl font-bold mb-6">Similar Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onAddToCompare={onAddToCompare}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
