import React, { createContext, useState, useEffect } from "react";
import { translations } from "./translations";
import productData from "../data/products.js";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Region can be: 'TR', 'EU', 'RU'
  const [region, setRegion] = useState(() => {
    return localStorage.getItem("selectedRegion") || null;
  });

  // Language based on region or explicit selection
  const [language, setLanguage] = useState("EN");
  const [currency, setCurrency] = useState("EU");

  // Theme support
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("selectedTheme") || "dark";
  });

  // Cart Support
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    document.body.classList.remove("light-theme", "dark-theme");
    if (theme === "light") {
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.add("dark-theme");
    }
    localStorage.setItem("selectedTheme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    if (region) {
      if (region === "TR") {
        setLanguage("TR");
        setCurrency("TR");
      } else if (region === "RU") {
        setLanguage("RU");
        setCurrency("RU");
      } else if (region === "US") {
        setLanguage("EN");
        setCurrency("USD");
      } else {
        setLanguage("EN");
        setCurrency("EU");
      }
      localStorage.setItem("selectedRegion", region);
    }
  }, [region]);

  const t = (key) => {
    if (key === 'currencySymbol') {
      if (currency === 'TR') return '₺';
      if (currency === 'EU') return '€';
      if (currency === 'RU') return '₽';
      if (currency === 'USD') return '$';
    }
    return translations[language][key] || key;
  };

  const getPrice = (product) => {
    if (!product || !product.prices) return 0;
    
    // currency state'i doğrudan JSON'daki anahtarlarla eşleşir
    const currentPrice = product.prices[currency];

    // Eğer seçili para biriminde fiyat yoksa, güvenlik için USD veya varsa ilk fiyatı döndür
    return currentPrice !== undefined ? currentPrice : (product.prices['USD'] || 0);
  };

  const addToCart = (product) => {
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
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const value = {
    region,
    setRegion,
    language,
    setLanguage,
    currency,
    theme,
    toggleTheme,
    t,
    products: productData,
    getPrice,
    cart,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
