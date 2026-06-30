import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function ProductBreadcrumb({ category, name }) {
  return (
    <div className="breadcrumb">
      <Link to="/">Home</Link>
      <ChevronRight size={14} />
      <Link to="/shop">Shop</Link>
      <ChevronRight size={14} />
      <Link to={`/shop?cat=${category}`} className="capitalize">{category}</Link>
      <ChevronRight size={14} />
      <span>{name}</span>
    </div>
  );
}
