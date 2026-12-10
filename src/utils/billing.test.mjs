import assert from 'node:assert/strict';
import { calculateBill } from './billing.js';

const item = (price, qty) => ({ price, qty });

// Empty cart
let b = calculateBill([], '');
assert.equal(b.total, 0);
assert.equal(b.delivery, 0);

// Under 500 -> delivery 100
b = calculateBill([item(299, 1)], '');
assert.equal(b.delivery, 100);
assert.equal(b.total, 399);

// Exactly 500 is NOT above 500 -> delivery charged
b = calculateBill([item(500, 1)], '');
assert.equal(b.delivery, 100);
assert.equal(b.total, 600);

// 501 -> free delivery
b = calculateBill([item(501, 1)], '');
assert.equal(b.delivery, 0);
assert.equal(b.total, 501);

// Coupon pushing the total under the threshold brings delivery back
b = calculateBill([item(550, 1)], 'GREEN15'); // 550 - 83 = 467
assert.equal(b.couponDiscount, 83);
assert.equal(b.delivery, 100);
assert.equal(b.total, 567);

// Bulk (5+ items) + coupon stack
b = calculateBill([item(200, 5)], 'planto10'); // 1000, -100, -50
assert.equal(b.couponDiscount, 100);
assert.equal(b.bulkDiscount, 50);
assert.equal(b.delivery, 0);
assert.equal(b.total, 850);

// Invalid coupon
b = calculateBill([item(600, 1)], 'NOPE');
assert.equal(b.couponValid, false);
assert.equal(b.discount, 0);

console.log('billing: all checks passed');
