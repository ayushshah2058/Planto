import { useState } from 'react';
import { Link } from 'react-router-dom';
import BillSummary from '../components/BillSummary.jsx';
import PlantArt from '../components/PlantArt.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { TrashIcon } from '../components/Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { COUPONS, formatNRs } from '../utils/billing.js';

export default function Cart() {
  const { items, setQty, removeItem, bill, coupon, setCoupon, clearCart } = useCart();
  const [code, setCode] = useState(coupon);
  const [msg, setMsg] = useState('');

  const apply = (e) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) {
      setCoupon('');
      setMsg('');
      return;
    }
    if (COUPONS[c]) {
      setCoupon(c);
      setMsg(`Coupon applied: ${COUPONS[c].label}`);
    } else {
      setCoupon('');
      setMsg('Invalid coupon code');
    }
  };

  if (items.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-white/60">Find a green friend to bring home.</p>
        <Link to="/shop" className="btn-solid mt-6">Shop plants</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      <SectionTitle>Your Cart</SectionTitle>
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ul className="space-y-4">
          {items.map((i) => (
            <li key={i.id} className="glass flex items-center gap-4 rounded-2xl p-4">
              <Link to={`/plants/${i.id}`} className="w-20 shrink-0 sm:w-24">
                <PlantArt type={i.art} potColor={i.potColor} />
              </Link>
              <div className="min-w-0 flex-1">
                <Link to={`/plants/${i.id}`} className="block truncate font-medium hover:text-leaf-300">{i.name}</Link>
                <p className="text-sm text-white/60">{formatNRs(i.price)}</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="glass flex items-center rounded-lg text-sm">
                    <button className="px-3 py-1 hover:text-leaf-300" onClick={() => setQty(i.id, i.qty - 1)} aria-label={`Decrease ${i.name}`}>−</button>
                    <span className="w-6 text-center">{i.qty}</span>
                    <button className="px-3 py-1 hover:text-leaf-300" onClick={() => setQty(i.id, i.qty + 1)} aria-label={`Increase ${i.name}`}>+</button>
                  </div>
                  <button onClick={() => removeItem(i.id)} className="text-white/60 hover:text-red-400" aria-label={`Remove ${i.name}`}>
                    <TrashIcon />
                  </button>
                </div>
              </div>
              <p className="text-sm font-semibold sm:text-base">{formatNRs(i.price * i.qty)}</p>
            </li>
          ))}
          <li>
            <button onClick={clearCart} className="text-xs text-white/50 hover:text-red-400">Clear cart</button>
          </li>
        </ul>

        <aside className="glass h-fit rounded-3xl p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
          <form onSubmit={apply} className="mb-5 flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Coupon code"
              aria-label="Coupon code"
              className="input"
            />
            <button className="btn-outline">Apply</button>
          </form>
          {msg && (
            <p className={`-mt-3 mb-4 text-xs ${bill.couponValid ? 'text-leaf-300' : 'text-red-400'}`}>{msg}</p>
          )}
          <p className="mb-4 text-[11px] text-white/40">Try PLANTO10, GREEN15 or WELCOME5. Buy 5+ plants for an extra 5% off.</p>
          <BillSummary bill={bill} />
          <Link to="/checkout" className="btn-solid mt-6 w-full">Proceed to Checkout</Link>
        </aside>
      </div>
    </div>
  );
}
