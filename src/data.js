export const starterData = {
  customers: [
    { id: 'C-1001', name: 'Jordan Lee', email: 'jordan@example.com', joined: '2026-11-03', status: 'Active' },
    { id: 'C-1002', name: 'Morgan Taylor', email: 'morgan@example.com', joined: '2026-11-12', status: 'Active' },
    { id: 'C-1003', name: 'Casey Rivera', email: 'casey@example.com', joined: '2026-10-20', status: 'Paused' }
  ],
  subscriptions: [
    { id: 'S-2001', customerId: 'C-1001', plan: 'Monthly Brew Box', frequency: 'Monthly', nextDate: '2026-12-15', status: 'Active' },
    { id: 'S-2002', customerId: 'C-1002', plan: 'Monthly Brew Box', frequency: 'Monthly', nextDate: '2026-12-18', status: 'Active' },
    { id: 'S-2003', customerId: 'C-1003', plan: 'Monthly Brew Box', frequency: 'Monthly', nextDate: '2027-01-05', status: 'Paused' }
  ],
  orders: [
    { id: 'O-3001', customerId: 'C-1001', date: '2026-12-01', amount: 24, status: 'Shipped' },
    { id: 'O-3002', customerId: 'C-1002', date: '2026-12-03', amount: 24, status: 'Processing' },
    { id: 'O-3003', customerId: 'C-1003', date: '2026-12-04', amount: 24, status: 'Pending' }
  ],
  inventory: [
    { id: 'I-4001', item: 'Featured whole-bean coffee', category: 'Coffee', quantity: 42, reorderAt: 15, unit: 'bags' },
    { id: 'I-4002', item: 'Brew Box mailer', category: 'Packaging', quantity: 68, reorderAt: 20, unit: 'boxes' },
    { id: 'I-4003', item: 'Brewing information card', category: 'Printed materials', quantity: 90, reorderAt: 25, unit: 'cards' }
  ]
};

export function readStore() {
  try {
    const saved = localStorage.getItem('brew-box-data');
    return saved ? { ...starterData, ...JSON.parse(saved) } : structuredClone(starterData);
  } catch {
    return structuredClone(starterData);
  }
}

export function writeStore(data) {
  localStorage.setItem('brew-box-data', JSON.stringify(data));
}

export function filterRows(rows, query) {
  const q = query.trim().toLowerCase();
  if (!q) return rows;
  return rows.filter(row => Object.values(row).some(value => String(value).toLowerCase().includes(q)));
}

export function summarize(data) {
  return {
    customers: data.customers.length,
    activeSubscriptions: data.subscriptions.filter(x => x.status === 'Active').length,
    openOrders: data.orders.filter(x => ['Pending', 'Processing'].includes(x.status)).length,
    lowStock: data.inventory.filter(x => x.quantity <= x.reorderAt).length,
    revenue: data.orders.reduce((sum, order) => sum + Number(order.amount || 0), 0)
  };
}