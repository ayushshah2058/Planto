import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { calculateBill } from '../utils/billing';

const CartContext = createContext(null);
const STORAGE_KEY = 'planto-cart-v1';

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { plant, qty = 1 } = action;
      const exists = state.find((i) => i.id === plant.id);
      if (exists) {
        return state.map((i) =>
          i.id === plant.id ? { ...i, qty: Math.min(20, i.qty + qty) } : i
        );
      }
      return [...state, { ...plant, qty }];
    }
    case 'SET_QTY':
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: Math.min(20, action.qty) } : i))
        .filter((i) => i.qty > 0);
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], loadInitial);
  const [coupon, setCoupon] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const bill = useMemo(() => calculateBill(items, coupon), [items, coupon]);

  const value = useMemo(
    () => ({
      items,
      coupon,
      setCoupon,
      bill,
      toast,
      count: bill.totalQty,
      addToCart: (plant, qty = 1) => {
        dispatch({ type: 'ADD', plant, qty });
        setToast(`${plant.name} added to cart`);
      },
      setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
      removeItem: (id) => dispatch({ type: 'REMOVE', id }),
      clearCart: () => {
        dispatch({ type: 'CLEAR' });
        setCoupon('');
      },
    }),
    [items, coupon, bill, toast]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
