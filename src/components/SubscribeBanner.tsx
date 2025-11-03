import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const SubscribeBanner = () => {
  const [email, setEmail] = useState("");
  const [isVisible, setIsVisible] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
  const [isClosed, setIsClosed] = useState(false);
  const location = useLocation();

  // ✅ Handle subscription
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("You're now subscribed!", {
        description:
          "We'll notify you about the latest printer offers and restocks.",
      });
      setEmail("");
      setIsVisible(false);
    }
  };

  // ✅ Handle close — only hides for this session (not saved)
  const handleClose = () => {
    setIsClosed(true);
    setIsVisible(false);
  };

  // ✅ Scroll-based visibility (only if not manually closed)
  useEffect(() => {
    if (isClosed) return;

    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isClosed]);

  // ✅ Detect desktop
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Show only on products page + desktop + visible
  if (location.pathname !== "/products" || !isVisible || !isDesktop) return null;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute ml-52 top-20 left-0 right-0 z-40 mt-6 px-64"
    >
      <div className="container mx-auto">
        <div className="glass-card rounded-2xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center space-x-3">
              <div className="bg-primary/10 p-1.5 sm:p-2 rounded-full">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase font-bold">
                  Get Printer Deals & Updates
                </p>
                <p className="text-sm tracking-[0.1em] text-muted-foreground uppercase font-bold">
                  The latest label
                  printer arrivals.
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="absolute top-2 right-2 sm:relative sm:top-0 sm:right-0"
            >
              <X className="h-4 w-4 text-gray-700" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SubscribeBanner;
