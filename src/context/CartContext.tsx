
import React, {createContext, useContext, useState} from 'react';

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export type CartItem = Product & {
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({children}: {children: React.ReactNode}) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(previousCart => {
      const existing = previousCart.find(item => item.id === product.id);

      if (existing) {
        return previousCart.map(item =>
          item.id === product.id
            ? {...item, quantity: item.quantity + 1}
            : item,
        );
      }

      return [...previousCart, {...product, quantity: 1}];
    });
  };

  const increaseQuantity = (id: string) => {
    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id
          ? {...item, quantity: item.quantity + 1}
          : item,
      ),
    );
  };

  const decreaseQuantity = (id: string) => {
    setCart(previousCart =>
      previousCart
        .map(item =>
          item.id === id
            ? {...item, quantity: item.quantity - 1}
            : item,
        )
        .filter(item => item.quantity > 0),
    );
  };

  const removeFromCart = (id: string) => {
    setCart(previousCart => previousCart.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
      }}>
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
