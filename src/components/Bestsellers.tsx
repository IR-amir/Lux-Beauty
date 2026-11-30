import { memo } from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';

function Bestsellers({ list }: { list: Product[] }) {
  if (!list.length) return null;
  return (
    <section className="py-8">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-xl font-black mb-6">پرفروش‌ترین محصولات</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.slice(0, 8).map((p) => (
            <ProductCard key={p.id} data={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Bestsellers);