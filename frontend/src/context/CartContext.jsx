import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [count, setCount] = useState(0);

  const { user } = useAuth();

  const fetchCart = async () => {
    if (!localStorage.getItem("token")) {
      setCount(0);
      return;
    }

    try {
      const res = await API.get("/cart");
      setCount(res.data.length);
    } catch (error) {
      setCount(0);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  return (
    <CartContext.Provider
      value={{
        count,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);