import { useEffect, useMemo, useState } from 'react';
import { FiEye, FiClock } from 'react-icons/fi';
import { getShopData } from '../api/client';

type Post = {
  id: number;
  Name: string;
  category: string;
  Src: string;
  published_date: string;
  views: number;
};

export default function Blog() {
  const [items, setItems] = useState<Post[]>([]);
  const [pick, setPick] = useState('all');

  useEffect(() => {
    getShopData().then((d) => setItems(d.blogPosts || [])).catch(() => {});
  }, []);

  const cats = useMemo(() => {
    return ['all', ...Array.from(new Set(items.map((x) => x.category).filter(Boolean)))];
  }, [items]);

  const show = useMemo(() => {
    let list = [...items];
    if (pick === 'view') list.sort((a, b) => (b.views || 0) - (a.views || 0));
    else if (pick === 'new') list.sort((a, b) => String(b.published_date).localeCompare(String(a.published_date)));
    else if (pick !== 'all') list = list.filter((x) => x.category === pick);
    return list;
  }, [items, pick]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6">
      <div className="box p-5 mb-6">
        <h2 className="font-black text-center mb-4">فیلتر مطالب</h2>
        <div className="flex gap-2 flex-wrap justify-center">
          <button onClick={() => setPick('view')} className={`text-xs px-4 py-2 rounded-full border ${pick === 'view' ? 'text-white bg-(--primary)' : 'border-(--line)'}`}>
            پربازدیدها
          </button>
          <button onClick={() => setPick('new')} className={`text-xs px-4 py-2 rounded-full border ${pick === 'new' ? 'text-white bg-(--primary)' : 'border-(--line)'}`}>
            جدیدترین
          </button>
          {cats.map((c) => (
            <button key={c} onClick={() => setPick(c)} className={`text-xs px-4 py-2 rounded-full border ${pick === c ? 'text-white bg-(--primary)' : 'border-(--line)'}`}>
              {c === 'all' ? 'همه' : c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {show.map((p) => (
          <div key={p.id} className="box overflow-hidden fade">
            <img src={p.Src} alt={p.Name} loading="lazy" className="w-full h-[200px] object-cover" />
            <div className="p-5">
              <span className="text-xs px-3 py-1 rounded-full bg-(--light) text-(--primary)">{p.category}</span>
              <h3 className="font-black mt-3 text-sm leading-6">{p.Name}</h3>
              <div className="flex items-center gap-4 mt-3 text-xs text-(--text2)">
                <span className="flex items-center gap-1"><FiClock /> {p.published_date}</span>
                <span className="flex items-center gap-1"><FiEye /> {p.views}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {show.length === 0 && <p className="text-center py-12 text-(--text2)">مطلبی پیدا نشد</p>}
    </div>
  );
}