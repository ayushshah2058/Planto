// Billing rules (all amounts in NRs)
// - Discount applies to the item subtotal.
// - Delivery is FREE when the discounted subtotal is above NRs 500, otherwise NRs 100.
// - Bulk discount: 5% automatically when the cart has 5 or more items.
export const FREE_DELIVERY_ABOVE = 500;
export const DELIVERY_CHARGE = 100;
export const BULK_QTY = 5;
export const BULK_PERCENT = 5;

export const COUPONS = {
  PLANTO10: { percent: 10, label: '10% off' },
  GREEN15: { percent: 15, label: '15% off' },
  WELCOME5: { percent: 5, label: '5% off' },
};

export const formatNRs = (n) =>
  'NRs ' + Math.round(n).toLocaleString('en-IN');

export function calculateBill(items, couponCode) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const totalQty = items.reduce((s, i) => s + i.qty, 0);

  const coupon = couponCode ? COUPONS[couponCode.trim().toUpperCase()] : null;
  const couponDiscount = coupon ? Math.round((subtotal * coupon.percent) / 100) : 0;
  const bulkDiscount =
    totalQty >= BULK_QTY ? Math.round((subtotal * BULK_PERCENT) / 100) : 0;
  const discount = couponDiscount + bulkDiscount;

  const afterDiscount = subtotal - discount;
  const delivery =
    subtotal === 0 ? 0 : afterDiscount > FREE_DELIVERY_ABOVE ? 0 : DELIVERY_CHARGE;
  const total = afterDiscount + delivery;
  const toFreeDelivery =
    subtotal === 0 ? 0 : Math.max(0, FREE_DELIVERY_ABOVE + 1 - afterDiscount);

  return {
    subtotal,
    totalQty,
    couponDiscount,
    bulkDiscount,
    discount,
    afterDiscount,
    delivery,
    total,
    toFreeDelivery,
    couponValid: !!coupon,
  };
}
