import { formatNRs, FREE_DELIVERY_ABOVE } from '../utils/billing.js';

export default function BillSummary({ bill, className = '' }) {
  const Row = ({ label, value, strong, accent }) => (
    <div className={`flex justify-between text-sm ${strong ? 'border-t border-white/15 pt-3 text-base font-semibold' : ''}`}>
      <dt className="text-white/70">{label}</dt>
      <dd className={accent ? 'text-leaf-300' : ''}>{value}</dd>
    </div>
  );

  return (
    <dl className={`space-y-3 ${className}`}>
      <Row label={`Subtotal (${bill.totalQty} items)`} value={formatNRs(bill.subtotal)} />
      {bill.couponDiscount > 0 && <Row label="Coupon discount" value={`− ${formatNRs(bill.couponDiscount)}`} accent />}
      {bill.bulkDiscount > 0 && <Row label="Bulk discount (5+ plants)" value={`− ${formatNRs(bill.bulkDiscount)}`} accent />}
      <Row
        label="Delivery"
        value={bill.delivery === 0 ? 'FREE' : formatNRs(bill.delivery)}
        accent={bill.delivery === 0}
      />
      <Row label="Total" value={formatNRs(bill.total)} strong />
      {bill.toFreeDelivery > 0 && (
        <p className="rounded-lg bg-leaf-500/10 p-3 text-xs text-leaf-300">
          Add {formatNRs(bill.toFreeDelivery)} more to get free delivery (above {formatNRs(FREE_DELIVERY_ABOVE)}).
        </p>
      )}
    </dl>
  );
}
