import { X } from "lucide-react";
import { useState } from "react";
import { promoStrips } from "@/data/banners";

export const PromoBanner = () => {
  const [visible, setVisible] = useState(true);
  const [currentPromo, setCurrentPromo] = useState(0);

  if (!visible) return null;

  const promo = promoStrips[currentPromo];

  return (
    <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-2 px-4">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1 justify-center">
          {promo.icon && <span className="text-lg">{promo.icon}</span>}
          <span className="text-sm font-medium">{promo.text}</span>
        </div>
        <button
          onClick={() => setVisible(false)}
          className="hover:bg-white/20 rounded-full p-1 transition-colors"
          aria-label="Close banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
