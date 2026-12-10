import { Link, useParams } from 'react-router-dom';
import { LeafLogo } from '../components/Icons.jsx';
import { formatNRs } from '../utils/billing.js';
import { loadOrders } from './Checkout.jsx';

export default function Invoice() {
  const { orderId } = useParams();
  const order = loadOrders()[orderId];

  if (!order) {
    return (
      <div className="container-x py-24 text-center">
        <p className="text-white/70">Invoice not found on this device.</p>
        <Link to="/shop" className="btn-outline mt-6">Back to shop</Link>
      </div>
    );
  }

  const { bill, customer: c } = order;
  const date = new Date(order.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });

  return (
    <div className="container-x max-w-3xl py-12">
      <div className="mb-6 rounded-2xl bg-leaf-500/15 p-4 text-center text-sm text-leaf-300 no-print">
        Thank you, {c.name.split(' ')[0]}! Your order has been placed.
      </div>

      <article className="glass print-sheet rounded-3xl p-6 sm:p-10">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-white/15 pb-6">
          <div className="flex items-center gap-2">
            <LeafLogo size={36} />
            <div>
              <p className="text-xl font-semibold">Planto.</p>
              <p className="text-xs text-white/60">Kathmandu, Nepal</p>
            </div>
          </div>
          <div className="text-right text-sm">
            <p className="text-lg font-semibold">INVOICE</p>
            <p className="text-white/70">#{order.orderId}</p>
            <p className="text-white/70">{date}</p>
          </div>
        </header>

        <section className="grid gap-4 py-6 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase text-white/50">Billed to</p>
            <p className="font-medium">{c.name}</p>
            <p className="text-white/70">{c.phone}</p>
            {c.email && <p className="text-white/70">{c.email}</p>}
          </div>
          <div>
            <p className="text-xs uppercase text-white/50">Deliver to</p>
            <p className="text-white/70">{c.address}</p>
            <p className="text-white/70">{c.city}</p>
            <p className="mt-1 text-xs text-white/50">Payment: {c.payment === 'cod' ? 'Cash on Delivery' : c.payment}</p>
          </div>
        </section>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-sm">
            <thead>
              <tr className="border-b border-white/15 text-left text-xs uppercase text-white/50">
                <th className="py-2">Item</th>
                <th className="py-2 text-right">Price</th>
                <th className="py-2 text-right">Qty</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((i) => (
                <tr key={i.id} className="border-b border-white/10">
                  <td className="py-3">{i.name}</td>
                  <td className="py-3 text-right">{formatNRs(i.price)}</td>
                  <td className="py-3 text-right">{i.qty}</td>
                  <td className="py-3 text-right">{formatNRs(i.price * i.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="ml-auto mt-6 w-full max-w-xs space-y-2 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatNRs(bill.subtotal)}</dd></div>
          {bill.couponDiscount > 0 && (
            <div className="flex justify-between"><dt>Coupon ({order.coupon})</dt><dd>− {formatNRs(bill.couponDiscount)}</dd></div>
          )}
          {bill.bulkDiscount > 0 && (
            <div className="flex justify-between"><dt>Bulk discount</dt><dd>− {formatNRs(bill.bulkDiscount)}</dd></div>
          )}
          <div className="flex justify-between"><dt>Delivery</dt><dd>{bill.delivery === 0 ? 'FREE' : formatNRs(bill.delivery)}</dd></div>
          <div className="flex justify-between border-t border-white/20 pt-2 text-base font-semibold">
            <dt>Total</dt><dd>{formatNRs(bill.total)}</dd>
          </div>
        </dl>
      </article>

      <div className="mt-6 flex flex-wrap justify-center gap-3 no-print">
        <button onClick={() => window.print()} className="btn-solid">Print / Save as PDF</button>
        <Link to="/shop" className="btn-outline">Continue shopping</Link>
      </div>
    </div>
  );
}
