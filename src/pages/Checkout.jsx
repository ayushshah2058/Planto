import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BillSummary from '../components/BillSummary.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatNRs } from '../utils/billing.js';

export const ORDERS_KEY = 'planto-orders-v1';

export function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY)) || {};
  } catch {
    return {};
  }
}

export default function Checkout() {
  const { items, bill, coupon, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Kathmandu',
    address: '',
    payment: 'cod',
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <p className="text-white/70">Your cart is empty.</p>
        <Link to="/shop" className="btn-solid mt-6">Shop plants</Link>
      </div>
    );
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Enter your full name';
    if (!/^(98|97)\d{8}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit Nepali mobile number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (form.address.trim().length < 5) e.address = 'Enter your delivery address';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const orderId = 'PL' + Date.now().toString().slice(-8);
    const order = {
      orderId,
      date: new Date().toISOString(),
      customer: form,
      items: items.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
      coupon,
      bill,
    };
    const all = loadOrders();
    all[orderId] = order;
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(all));
    } catch {
      /* ignore */
    }
    clearCart();
    navigate(`/invoice/${orderId}`);
  };

  const Field = ({ id, label, type = 'text', ...rest }) => (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs text-white/70">{label}</label>
      <input id={id} type={type} value={form[id]} onChange={set(id)} className="input" {...rest} />
      {errors[id] && <p className="mt-1 text-xs text-red-400">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="container-x py-12">
      <SectionTitle>Checkout</SectionTitle>
      <form onSubmit={placeOrder} noValidate className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="glass space-y-4 rounded-3xl p-6">
          <h2 className="text-lg font-semibold">Delivery Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Full name" autoComplete="name" />
            <Field id="phone" label="Mobile number" inputMode="numeric" placeholder="98XXXXXXXX" autoComplete="tel" />
            <Field id="email" label="Email (optional)" type="email" autoComplete="email" />
            <Field id="city" label="City" />
          </div>
          <div>
            <label htmlFor="address" className="mb-1 block text-xs text-white/70">Delivery address</label>
            <textarea id="address" rows={3} value={form.address} onChange={set('address')} className="input" placeholder="Tole, ward, landmark" />
            {errors.address && <p className="mt-1 text-xs text-red-400">{errors.address}</p>}
          </div>

          <fieldset>
            <legend className="mb-2 text-xs text-white/70">Payment method</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['cod', 'Cash on Delivery'],
                ['esewa', 'eSewa'],
                ['khalti', 'Khalti'],
              ].map(([v, l]) => (
                <label
                  key={v}
                  className={`glass flex cursor-pointer items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                    form.payment === v ? 'border-leaf-400 ring-1 ring-leaf-400' : ''
                  }`}
                >
                  <input type="radio" name="payment" value={v} checked={form.payment === v} onChange={set('payment')} className="accent-leaf-500" />
                  {l}
                </label>
              ))}
            </div>
            {form.payment !== 'cod' && (
              <p className="mt-2 text-xs text-white/50">Demo only: no real payment is processed. Connect a payment gateway for production.</p>
            )}
          </fieldset>
        </div>

        <aside className="glass h-fit rounded-3xl p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-semibold">Your Order</h2>
          <ul className="mb-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3">
                <span className="truncate text-white/80">{i.name} × {i.qty}</span>
                <span>{formatNRs(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-white/15 pt-4">
            <BillSummary bill={bill} />
          </div>
          <button type="submit" className="btn-solid mt-6 w-full">Place Order · {formatNRs(bill.total)}</button>
        </aside>
      </form>
    </div>
  );
}
