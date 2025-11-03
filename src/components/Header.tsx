import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, GitCompare, LogOut, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SubscribeBanner from "./SubscribeBanner";
import logo2 from "@/assets/logo2.png";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRef, useState } from "react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  compareCount: number;
}

export const Header = ({
  searchQuery,
  onSearchChange,
  cartCount,
  compareCount,
}: HeaderProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const recognitionRef = useRef<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/products");
  };

  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Your browser does not support voice recognition.");
      return;
    }

    if (!recognitionRef.current) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = "en-US";
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onSearchChange(transcript);
      };
    }

    recognitionRef.current.start();
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-gray-900/90 border-b border-gray-700 shadow-[0_4px_30px_rgba(0,0,0,0.3)] transition-all duration-300">
      <SubscribeBanner />

      <div className="container flex h-16 md:h-20 items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left Section - Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold text-lg hover:opacity-80 transition-all duration-200"
        >
          <img src={logo2} alt="logo" className="w-auto h-8 sm:h-10 object-contain" />
        </Link>

        {/* Mobile Menu & Search Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowSearch((prev) => !prev)}
            className="hover:bg-gray-800 text-gray-100"
          >
            <svg
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
            >
              <path
                d="M11.15 5.6h.01m3.337 1.913h.01m-6.979 0h.01M5.541 11h.01M15 15h2.706a1.957 1.957 0 0 0 1.883-1.325A9 9 0 1 0 2.043 11.89 9.1 9.1 0 0 0 7.2 19.1a8.62 8.62 0 0 0 3.769.9A2.013 2.013 0 0 0 13 18v-.857A2.034 2.034 0 0 1 15 15Z"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                stroke="currentColor"
              />
            </svg>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="hover:bg-gray-800 text-gray-100"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Center Section - Search Bar (Hidden on Mobile) */}
        <div className="hidden md:flex flex-1 justify-center">
          <form
            className="flex items-center w-full max-w-lg mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 flex items-center ps-3 pointer-events-none">
                <svg
                  viewBox="0 0 21 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-gray-400"
                >
                  <path
                    d="M11.15 5.6h.01m3.337 1.913h.01m-6.979 0h.01M5.541 11h.01M15 15h2.706a1.957 1.957 0 0 0 1.883-1.325A9 9 0 1 0 2.043 11.89 9.1 9.1 0 0 0 7.2 19.1a8.62 8.62 0 0 0 3.769.9A2.013 2.013 0 0 0 13 18v-.857A2.034 2.034 0 0 1 15 15Z"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    stroke="currentColor"
                  />
                </svg>
              </div>

              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-gray-800 border border-gray-600 text-white text-sm rounded-lg 
                focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 placeholder-gray-400"
              />

              <button
                type="button"
                onClick={handleVoiceSearch}
                className="absolute inset-y-0 right-0 flex items-center pr-3"
              >
                <svg
                  viewBox="0 0 16 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-gray-400 hover:text-white transition"
                >
                  <path
                    d="M15 7v3a5.006 5.006 0 0 1-5 5H6a5.006 5.006 0 0 1-5-5V7m7 9v3m-3 0h6M7 1h2a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Z"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    stroke="currentColor"
                  />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Right Section - Actions */}
        <nav className="hidden md:flex items-center gap-3">
          <Link to="/compare">
            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-gray-800">
              <GitCompare className="h-5 w-5 text-gray-100" />
              {compareCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-white text-black font-medium animate-pulse">
                  {compareCount}
                </Badge>
              )}
            </Button>
          </Link>

          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-gray-800">
              <ShoppingCart className="h-5 w-5 text-gray-100" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-white text-black font-medium animate-pulse">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 rounded-full px-3 py-1 hover:bg-gray-800 text-gray-100"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:inline font-medium">
                    {user.displayName || "Account"}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="mt-2 w-40 rounded-xl shadow-lg border border-gray-700 bg-gray-900/80 backdrop-blur-md text-gray-100"
              >
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-gray-100 hover:bg-gray-800">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/auth">
              <Button variant="ghost" className="flex items-center gap-2 rounded-full px-3 py-1 hover:bg-gray-800 text-gray-100">
                <User className="h-5 w-5" />
                <span className="hidden sm:inline font-medium">Login</span>
              </Button>
            </Link>
          )}
        </nav>
      </div>

      {/* Mobile Search Field */}
      {showSearch && (
        <div className="md:hidden px-4 pb-3 animate-in fade-in slide-in-from-top-2">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-gray-800 border border-gray-600 text-white text-sm rounded-lg 
            focus:ring-blue-500 focus:border-blue-500 p-2 placeholder-gray-400"
          />
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900/95 border-t border-gray-700 py-3 px-4 space-y-2 animate-in slide-in-from-top-4">
          <Link to="/compare" className="flex items-center gap-2 text-gray-100">
            <GitCompare className="h-5 w-5" /> Compare
          </Link>
          <Link to="/cart" className="flex items-center gap-2 text-gray-100">
            <ShoppingCart className="h-5 w-5" /> Cart
          </Link>
          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-100 w-full text-left"
            >
              <LogOut className="h-5 w-5" /> Logout
            </button>
          ) : (
            <Link to="/auth" className="flex items-center gap-2 text-gray-100">
              <User className="h-5 w-5" /> Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
};
