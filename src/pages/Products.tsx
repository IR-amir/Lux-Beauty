import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import type { Product } from '../types';
import { getShopData } from '../api/client';
import ProductCard from '../components/ProductCard';

export default function Products({ kind }: { kind: string }) {
  const favs = useSelector((s: RootState) => s.fav.list);
  const [items, setItems] = useState<Product[]>([]);
  const [sort, setSort] = useState('view');
  const [brand, setBrand] = useState<string[]>([]);
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getShopData().then(d => setItems(d.Products || [])).catch(() => {});
  }, []);

  const brands = useMemo(() => {
    return Array.from(new Set(items.map(x => x.Brand).filter(Boolean)));
  }, [items]);

  const show = useMemo(() => {
    let list = [...items];
    if (kind === 'discount') list = list.filter(x => (x.Discount?.percentage || 0) > 0);
    else if (kind === 'fav') list = list.filter(x => favs.includes(x.id));
    else if (kind !== 'all') list = list.filter(x => x.Sulg === kind);

    if (brand.length) list = list.filter(x => brand.includes(x.Brand));
    if (min) list = list.filter(x => x.Price >= Number(min));
    if (max) list = list.filter(x => x.Price <= Number(max));

    if (sort === 'cheap') list.sort((a, b) => a.Price - b.Price);
    else if (sort === 'high') list.sort((a, b) => b.Price - a.Price);
    else if (sort === 'new') list.sort((a, b) => b.id - a.id);
    else list.sort((a, b) => (b.Star || 0) - (a.Star || 0));
    return list;
  }, [items, kind, brand, min, max, sort, favs]);

  function pick(b: string) {
    setBrand(v => v.includes(b) ? v.filter(x => x !== b) : [...v, b]);
  }

  const box = (
    <div className="box p-5">
      <p className="font-black mb-3">مرتب‌سازی</p>
      <select value={sort} onChange={e => setSort(e.target.value)} className="w-full border rounded-xl p-2.5 text-sm border-(--line) bg-white">
        <option value="view">پربازدیدترین</option>
        <option value="cheap">ارزان‌ترین</option>
        <option value="high">گران‌ترین</option>
        <option value="new">جدیدترین</option>
      </select>

      <p className="font-black mt-5 mb-3">قیمت</p>
      <div className="flex gap-2">
        <input value={min} onChange={e => setMin(e.target.value)} placeholder="از" type="number" className="w-full border rounded-xl p-2 text-sm border-(--line)" />
        <input value={max} onChange={e => setMax(e.target.value)} placeholder="تا" type="number" className="w-full border rounded-xl p-2 text-sm border-(--line)" />
      </div>

      <p className="font-black mt-5 mb-3">برند</p>
      <div className="space-y-2">
        {brands.map(b => (
          <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={brand.includes(b)} onChange={() => pick(b)} />
            {b}
          </label>
        ))}
      </div>

      <button onClick={() => { setBrand([]); setMin(''); setMax(''); }} className="w-full mt-5 text-sm border rounded-xl py-2 border-(--line)">
        حذف فیلترها
      </button>
    </div>
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 mt-6">
      <p className="text-sm text-(--text2) mb-4">{show.length} کالا پیدا شد</p>
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="hidden lg:block w-[260px] shrink-0 sticky top-24">{box}</div>
        <div className="flex-1 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {show.map(p => <ProductCard key={p.id} data={p} />)}
          </div>
          {show.length === 0 && <p className="text-center py-16 text-(--text2)">چیزی پیدا نشد</p>}
        </div>
      </div>

      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 btn shadow-xl"
      >
        فیلترها
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 p-4 overflow-y-auto lg:hidden" onClick={() => setOpen(false)}>
          <div onClick={e => e.stopPropagation()}>
            {box}
            <button onClick={() => setOpen(false)} className="btn w-full mt-3">بستن</button>
          </div>
        </div>
      )}
    </div>
  );
}