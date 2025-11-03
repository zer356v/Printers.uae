import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SlidersHorizontal, X } from "lucide-react";
import { brands } from "@/data/products";

interface FilterState {
  brands: string[];
  priceRange: [number, number];
  categories: string[];
  connectivity: string[];
  inStock: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  isMobile?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const FilterSidebar = ({ filters, onFilterChange, isMobile, open, onOpenChange }: FilterSidebarProps) => {
  const [priceRange, setPriceRange] = useState<number[]>(filters.priceRange);

  const toggleBrand = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    onFilterChange({ ...filters, brands: newBrands });
  };

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const toggleConnectivity = (conn: string) => {
    const newConn = filters.connectivity.includes(conn)
      ? filters.connectivity.filter(c => c !== conn)
      : [...filters.connectivity, conn];
    onFilterChange({ ...filters, connectivity: newConn });
  };

  const connectivityOptions = ['USB', 'WiFi', 'Bluetooth', 'Ethernet', 'Serial'];
  const categoryOptions = [
    { id: 'label', name: 'Label Printers' },
    { id: 'thermal', name: 'Thermal Printers' },
    { id: 'barcode', name: 'Barcode Printers' },
    { id: 'accessories', name: 'Accessories' },
  ];

  const clearAllFilters = () => {
    onFilterChange({
      brands: [],
      priceRange: [0, 200000],
      categories: [],
      connectivity: [],
      inStock: false,
    });
  };

  const activeFilterCount = filters.brands.length + filters.categories.length + filters.connectivity.length + (filters.inStock ? 1 : 0);

  const FilterContent = () => (
    <div className="space-y-6">
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between pb-4 border-b">
          <span className="text-sm font-medium">{activeFilterCount} filters applied</span>
          <Button variant="ghost" size="sm" onClick={clearAllFilters} className="h-8 px-2 text-primary">
            Clear All
          </Button>
        </div>
      )}

      <div>
        <h3 className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-bold mb-3 ">Category</h3>
        <div className="space-y-3">
          {categoryOptions.map(cat => (
            <div key={cat.id} className="flex items-center space-x-2">
              <Checkbox
                id={`cat-${cat.id}`}
                checked={filters.categories.includes(cat.id)}
                onCheckedChange={() => toggleCategory(cat.id)}
                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <Label htmlFor={`cat-${cat.id}`} className="text-sm tracking-[0.1em] text-muted-foreground uppercase font-bold">
                {cat.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-bold mb-3">Brand</h3>
        <ScrollArea className="h-48">
          <div className="space-y-3 pr-4">
            {brands.map(brand => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={filters.brands.includes(brand)}
                  onCheckedChange={() => toggleBrand(brand)}
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label htmlFor={`brand-${brand}`} className="text-sm tracking-[0.1em] text-muted-foreground uppercase font-bold">
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-bold mb-3">Connectivity</h3>
        <div className="space-y-3">
          {connectivityOptions.map(conn => (
            <div key={conn} className="flex items-center space-x-2">
              <Checkbox
                id={`conn-${conn}`}
                checked={filters.connectivity.includes(conn)}
                onCheckedChange={() => toggleConnectivity(conn)}
                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <Label htmlFor={`conn-${conn}`} className="text-sm tracking-[0.1em] text-muted-foreground uppercase font-bold">
                {conn}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-bold mb-3">Availability</h3>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="inStock"
            checked={filters.inStock}
            onCheckedChange={(checked) => 
              onFilterChange({ ...filters, inStock: checked as boolean })
            }
            className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <Label htmlFor="inStock" className="text-sm tracking-[0.1em] text-muted-foreground uppercase font-bold">
            In Stock Only
          </Label>
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="left" className="w-[85vw] sm:w-[400px] p-0">
          <SheetHeader className="p-6 pb-4 border-b">
            <SheetTitle className="text-xl font-heading">Filters</SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-[calc(100vh-80px)]">
            <div className="p-6">
              <FilterContent />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    );
  }
  return (
    <aside className="hidden lg:block w-72 bg-card border-r border-border sticky top-16 h-[calc(100vh-4rem)] overflow-hidden">
      <ScrollArea className="h-full">
        <div className="p-6">
          <h2 className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-bold mb-6">Filters</h2>
          <FilterContent />
        </div>
      </ScrollArea>
    </aside>
  );
};
