import { useEffect, type ReactNode } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { CATALOG, addToCart, noteViewed, useCart } from '@/lib/cart';

// "Add to cart" for any product in the cart catalog. Shows "In cart" once added (coaching can be
// added again for another session).
const AddToCartButton = ({ slug, className = '', children }: { slug: string; className?: string; children?: ReactNode }) => {
  const { lines } = useCart();
  useEffect(() => { noteViewed(slug); }, [slug]);
  const product = CATALOG[slug];
  if (!product) return null;
  const inCart = lines.some((l) => l.slug === slug);
  const label = children ?? (inCart && product.kind !== 'session' ? 'In cart' : 'Add to cart');
  return (
    <button
      type="button"
      onClick={() => addToCart(slug)}
      className={`inline-flex items-center justify-center gap-2 ${className}`}
      aria-label={`Add ${product.name}${product.kind === 'session' ? `, ${product.detail}` : ''} to cart`}
    >
      {inCart && product.kind !== 'session' ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
      {label}
    </button>
  );
};

export default AddToCartButton;
