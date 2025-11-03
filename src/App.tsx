import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Compare from "./pages/Compare";
import QuoteRequest from "./pages/QuoteRequest";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import { Product } from "./data/products";
import { useToast } from "./hooks/use-toast";
import ScrollToTop from "./components/ScroolToTop";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

const queryClient = new QueryClient();

interface CartItem {
  product: Product;
  quantity: number;
}

const AppContent = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);

  // Load cart and compare list from localStorage when user logs in
  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`cart_${user.uid}`);
      const savedCompare = localStorage.getItem(`compare_${user.uid}`);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedCompare) setCompareList(JSON.parse(savedCompare));
    } else {
      setCart([]);
      setCompareList([]);
    }
  }, [user]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.uid}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  // Save compare list to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`compare_${user.uid}`, JSON.stringify(compareList));
    }
  }, [compareList, user]);

  const handleAddToCart = (product: Product) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to add items to cart.",
        variant: "destructive",
      });
      navigate("/auth", { state: { from: location } });
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleAddToCompare = (product: Product) => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to compare products.",
        variant: "destructive",
      });
      navigate("/auth", { state: { from: location } });
      return;
    }
    if (compareList.length >= 3) {
      toast({
        title: "Maximum reached",
        description: "You can compare up to 3 products at a time.",
        variant: "destructive",
      });
      return;
    }
    if (compareList.find(p => p.id === product.id)) {
      toast({
        title: "Already added",
        description: "This product is already in your comparison list.",
        variant: "destructive",
      });
      return;
    }
    setCompareList(prev => [...prev, product]);
    toast({
      title: "Added to compare",
      description: `${product.name} has been added to comparison.`,
    });
  };

  const handleRemoveFromCompare = (productId: string) => {
    setCompareList(prev => prev.filter(p => p.id !== productId));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        compareCount={compareList.length}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/products"
          element={
            <Products
              searchQuery={searchQuery}
              onAddToCart={handleAddToCart}
              onAddToCompare={handleAddToCompare}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetail
              onAddToCart={handleAddToCart}
              onAddToCompare={handleAddToCompare}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemoveFromCart}
            />
          }
        />
        <Route
          path="/compare"
          element={
            <Compare
              compareList={compareList}
              onRemove={handleRemoveFromCompare}
              onAddToCart={handleAddToCart}
            />
          }
        />
        <Route path="/quote" element={<QuoteRequest />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
