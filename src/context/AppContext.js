import React, { createContext, useState, useContext } from "react";

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [items, setItems] = useState([
    { 
      id: 1, 
      name: "Rose Bouquet", 
      price: 20, 
      category: "Bouquets",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop",
      description: "Beautiful red roses arranged in a classic bouquet"
    },
    { 
      id: 2, 
      name: "Tulip Package", 
      price: 30, 
      category: "Packages",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400&h=400&fit=crop",
      description: "Colorful tulips perfect for any occasion"
    },
    { 
      id: 3, 
      name: "Orchid Arrangement", 
      price: 50, 
      category: "Arrangements",
      image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=400&h=400&fit=crop",
      description: "Elegant orchids in a premium arrangement"
    },
    { 
      id: 4, 
      name: "Sunflower Delight", 
      price: 25, 
      category: "Bouquets",
      image: "https://images.unsplash.com/photo-1597848212624-e530bb4d4239?w=400&h=400&fit=crop",
      description: "Bright sunflowers to bring joy and warmth"
    },
  ]);

  const [packages, setPackages] = useState([
    { 
      id: 1, 
      name: "Spring Special", 
      items: [1, 2], 
      price: 45, 
      category: "Seasonal",
      image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&h=400&fit=crop",
      description: "A delightful mix of spring flowers"
    },
    { 
      id: 2, 
      name: "Luxury Collection", 
      items: [3], 
      price: 50, 
      category: "Premium",
      image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?w=400&h=400&fit=crop",
      description: "Premium flowers for special moments"
    },
  ]);

  const [categories, setCategories] = useState([
    "Bouquets",
    "Packages",
    "Arrangements",
    "Seasonal",
    "Premium",
  ]);

  const [theme, setTheme] = useState({
    primary: "#d63384",
    secondary: "#ffc0cb",
    background: "#fff5f7",
    accentLight: "#ffb6c1",
    accentDark: "#c71f6f",
  });

  const addItem = (item) => {
    setItems([...items, { ...item, id: Date.now() }]);
  };

  const updateItem = (id, updatedItem) => {
    setItems(items.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const addPackage = (pkg) => {
    setPackages([...packages, { ...pkg, id: Date.now() }]);
  };

  const updatePackage = (id, updatedPkg) => {
    setPackages(packages.map((pkg) => (pkg.id === id ? { ...pkg, ...updatedPkg } : pkg)));
  };

  const deletePackage = (id) => {
    setPackages(packages.filter((pkg) => pkg.id !== id));
  };

  const addCategory = (category) => {
    if (!categories.includes(category)) {
      setCategories([...categories, category]);
    }
  };

  const deleteCategory = (category) => {
    setCategories(categories.filter((cat) => cat !== category));
  };

  const updateTheme = (newTheme) => {
    setTheme({ ...theme, ...newTheme });
  };

  return (
    <AppContext.Provider
      value={{
        items,
        packages,
        categories,
        theme,
        addItem,
        updateItem,
        deleteItem,
        addPackage,
        updatePackage,
        deletePackage,
        addCategory,
        deleteCategory,
        updateTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
