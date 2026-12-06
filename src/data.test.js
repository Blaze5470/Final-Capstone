import { describe, expect, it } from 'vitest';
import { filterRows, summarize, starterData } from './data.js';

describe('Brew Box data helpers', () => {
  it('filters records by a case-insensitive partial match', () => {
    const result = filterRows(starterData.customers, 'JORDAN');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('C-1001');
  });

  it('calculates active subscriptions, open orders, low stock, and order value', () => {
    const data = structuredClone(starterData);
    data.inventory[0].quantity = 10;
    expect(summarize(data)).toEqual({
      customers: 3,
      activeSubscriptions: 2,
      openOrders: 2,
      lowStock: 1,
      revenue: 72
    });
  });
});