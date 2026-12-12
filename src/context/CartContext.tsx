
import React, {createContext, useContext, useState} from 'react';

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

type CartContextType = {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({children}: {children: React.ReactNode}) => {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart(previousCart => {
      const existing = previousCart.find(item => item.id === product.id);

      if (existing) {
        return previousCart;
      }

      return [...previousCart, product];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(previousCart => previousCart.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{cart, addToCart, removeFromCart}}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
};
