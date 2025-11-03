import { useState, useMemo } from "react";
import { Product, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { HeroBanner } from "@/components/HeroBanner";
import { CategoryNav } from "@/components/CategoryNav";
import { FeaturedSection } from "@/components/FeaturedSection";
import { useToast } from "@/hooks/use-toast";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SubscribeBanner from "@/components/SubscribeBanner";

interface ProductsProps {
  searchQuery: string;
  onAddToCart: (product: Product) => void;
  onAddToCompare: (product: Product) => void;
}

export default function Products({ searchQuery, onAddToCart, onAddToCompare }: ProductsProps) {
  const { toast } = useToast();
  const [sortBy, setSortBy] = useState<string>("popularity");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    brands: [] as string[],
    priceRange: [0, 200000] as [number, number],
    categories: [] as string[],
    connectivity: [] as string[],
    inStock: false,
  });

  // Get featured products
  const bestSellers = useMemo(() => products.filter(p => p.isBestSeller), []);
  const trending = useMemo(() => products.filter(p => p.isTrending), []);
  const newArrivals = useMemo(() => products.filter(p => p.isNew), []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Brand filter
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }

      // Price filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }

      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }

      // Connectivity filter
      if (filters.connectivity.length > 0) {
        const hasConnectivity = filters.connectivity.some(conn => 
          product.connectivity.includes(conn)
        );
        if (!hasConnectivity && product.connectivity.length > 0) return false;
      }

      // Stock filter
      if (filters.inStock && !product.inStock) {
        return false;
      }

      return true;
    });
  }, [searchQuery, filters]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      case "newest":
        return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case "popularity":
      default:
        return sorted.sort((a, b) => b.reviews - a.reviews);
    }
  }, [filteredProducts, sortBy]);

  const showFeaturedSections = !searchQuery && Object.values(filters).every(v => 
    Array.isArray(v) ? v.length === 0 : v === false || (Array.isArray(v) && v[0] === 0 && v[1] === 200000)
  );

  const activeFilterCount = filters.brands.length + filters.categories.length + filters.connectivity.length + (filters.inStock ? 1 : 0);

  return (
    <>
      <SubscribeBanner />
      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* Desktop Sidebar */}
        <FilterSidebar filters={filters} onFilterChange={setFilters} />
        
        {/* Mobile Filter Sheet */}
        <FilterSidebar 
          filters={filters} 
          onFilterChange={setFilters} 
          isMobile={true}
          open={mobileFiltersOpen}
          onOpenChange={setMobileFiltersOpen}
        />
        
        <main className="flex-1 p-4 lg:p-6">
          {showFeaturedSections && (
            <div className="animate-fade-in">
              <HeroBanner />
              <CategoryNav />
              
              <FeaturedSection
                title="🔥 Trending Now"
                subtitle="Most popular printers this week"
                products={trending}
                viewAllLink="/products"
                onAddToCart={onAddToCart}
                onAddToCompare={onAddToCompare}
              />
              
              <FeaturedSection
                title="⭐ Best Sellers"
                subtitle="Top-rated printers loved by customers"
                products={bestSellers}
                viewAllLink="/products"
                onAddToCart={onAddToCart}
                onAddToCompare={onAddToCompare}
              />
              
              <FeaturedSection
                title="✨ New Arrivals"
                subtitle="Latest additions to our collection"
                products={newArrivals}
                viewAllLink="/products"
                onAddToCart={onAddToCart}
                onAddToCompare={onAddToCompare}
              />
            </div>
          )}

          <div className="mb-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
                {searchQuery ? `Search results for "${searchQuery}"` : 'All Printers'}
              </h1>
              
              {/* Mobile Filter Button */}
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 relative"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <Badge className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm tracking-[0.1em] text-muted-foreground cursor-pointer font-bold">
                Showing <span className="text-sm tracking-[0.1em] text-muted-foreground cursor-pointer font-bold">{sortedProducts.length}</span> {sortedProducts.length === 1 ? 'product' : 'products'}
              </p>
              
              <div className="flex items-center gap-2">
                <span className="text-sm tracking-[0.1em] text-muted-foreground cursor-pointer font-bold hidden sm:inline">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy} >
                  <SelectTrigger className="w-full sm:w-[180px] bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-background text-sm tracking-[0.1em] text-muted-foreground cursor-pointer font-bold">
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {sortedProducts.length === 0 ? (
            <div className="text-center py-16 animate-fade-in">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <SlidersHorizontal className="h-12 w-12 text-muted-foreground" />
              </div>
              <p className="text-xl tracking-[0.1em] text-muted-foreground cursor-pointer font-medium mb-2">No products found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 animate-fade-in">
              {sortedProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onAddToCompare={onAddToCompare}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}
