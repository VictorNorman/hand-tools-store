interface Order {
  id: string;
  date: string;
  status: string;
  total: number;
  items: string[];
}

const mockOrders: Order[] = [
  { id: 'IRN-48291', date: '2026-06-12', status: 'Delivered', total: 84.97, items: ['Pro-Grip Claw Hammer', 'Utility Knife Pro'] },
  { id: 'IRN-47053', date: '2026-05-29', status: 'Shipped', total: 34.99, items: ['Precision Hand Saw'] },
  { id: 'IRN-46108', date: '2026-05-03', status: 'Delivered', total: 164.96, items: ['Digital Level Pro', 'Combination Screwdriver Set', 'Block Plane'] },
];

interface OrderCardProps {
  order: Order;
}

function OrderCard({ order }: OrderCardProps) {
  return (
    <div className="order-card">
      <div className="order-card-header">
        <div>
          <p className="order-id">{order.id}</p>
          <p className="order-date">
            {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="order-card-right">
          <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
          <span className="order-total">${order.total.toFixed(2)}</span>
        </div>
      </div>
      <p className="order-items">{order.items.join(', ')}</p>
    </div>
  );
}

export default function AccountOrders() {
  return (
    <section className="account-section">
      <h2>Recent Orders</h2>
      <div className="orders-list">
        {mockOrders.map(o => (
          <OrderCard key={o.id} order={o} />
        ))}
      </div>
    </section>
  );
}
