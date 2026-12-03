import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiStar, FiHeart, FiShoppingCart } from 'react-icons/fi';
import type { RootState } from '../app/store';
import type { Product } from '../types';
import { getShopData } from '../api/client';
import { add } from '../app/cartSlice';
import { toggle } from '../app/favSlice';
import ProductCard from '../components/ProductCard';

export default function Details() {
    const { id } = useParams();
    const [item, setItem] = useState<Product | null>(null);
    const [list, setList] = useState<Product[]>([]);
    const [count, setCount] = useState(1);

    const user = useSelector((s: RootState) => s.user.user);
    const favs = useSelector((s: RootState) => s.fav.list);
    const dispatch = useDispatch();
    const go = useNavigate();
    const liked = item ? favs.includes(item.id) : false;

    useEffect(() => {
        window.scrollTo({ top: 0 });
        getShopData().then((d) => {
            const all = d.Products || [];
            setList(all);
            const found = all.find((x: Product) => String(x.id) === String(id));
            setItem(found || null);
        }).catch(() => { });
    }, [id]);

    const same = useMemo(() => {
        if (!item) return [];
        return list.filter((x) => x.Sulg === item.Sulg && x.id !== item.id).slice(0, 4);
    }, [list, item]);

    if (!item) {
        return <p className="text-center py-16 text-(--text2)">در حال بارگذاری...</p>;
    }

    function buy(now: boolean) {
        if (!user) { go('/login'); return; }
        dispatch(add(item!));
        if (count > 1) {
            // چون add با یکی میاد، بقیه رو اضافه کن
            for (let i = 1; i < count; i++) dispatch(add(item!));
        }
        if (now) go('/cart');
        else alert('به سبد اضافه شد');
    }

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-6">
            <p className="text-xs text-(--text2) mb-4">
                <Link to="/" className="hover:text-(--primary)">خانه</Link> / <Link to="/products" className="hover:text-(--primary)">محصولات</Link> / {item.Name}
            </p>

            <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className="box overflow-hidden w-full lg:w-[420px] shrink-0">
                    <div className="relative">
                        <img src={item.Src} alt={item.Name} className="w-full h-[340px] md:h-[420px] object-cover" />
                        {item.Discount && item.Discount.percentage > 0 && (
                            <span className="absolute top-3 right-3 text-xs text-white px-3 py-1 rounded-full bg-(--primary)">
                                {item.Discount.percentage}% تخفیف
                            </span>
                        )}
                    </div>
                </div>

                <div className="box p-5 md:p-7 flex-1 w-full">
                    <p className="text-xs font-bold text-(--primary) mb-2">{item.Brand} | {item.Sulg}</p>
                    <h1 className="text-xl md:text-2xl font-black mb-3">{item.Name}</h1>

                    <div className="flex items-center gap-1 text-yellow-500 mb-4">
                        {Array.from({ length: item.Star || 0 }).map((_, i) => <FiStar key={i} size={15} />)}
                        <span className="text-xs text-(--text2) mr-2">{item.Star} از ۵</span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-xl font-black">{Number(item.Price).toLocaleString('fa-IR')} تومان</span>
                        {item.Discount && item.Discount.percentage > 0 && (
                            <span className="text-sm text-gray-400 line-through">{Number(item.Discount.originalPrice).toLocaleString('fa-IR')}</span>
                        )}
                    </div>

                    <p className="text-sm mb-5">
                        وضعیت: {item.Count > 0
                            ? <span className="text-green-600 font-bold">موجود ({item.Count} عدد)</span>
                            : <span className="text-red-500 font-bold">ناموجود</span>}
                    </p>

                    <div className="flex items-center gap-3 mb-5">
                        <div className="flex items-center gap-2 bg-(--bg) border border-(--line) rounded-full px-2 py-1">
                            <button onClick={() => setCount(c => c + 1)} className="w-8 h-8 rounded-full bg-white shadow text-lg">+</button>
                            <span className="w-6 text-center font-bold">{count}</span>
                            <button onClick={() => setCount(c => c > 1 ? c - 1 : 1)} className="w-8 h-8 rounded-full bg-white shadow text-lg">-</button>
                        </div>
                        <button onClick={() => { if (!user) go('/login'); else dispatch(toggle(item.id)); }} className="w-11 h-11 rounded-full border border-(--line) flex items-center justify-center hover:text-(--primary) transition">
                            <FiHeart color={liked ? '#e91e63' : '#333'} />
                        </button>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <button onClick={() => buy(false)} className="btn flex-1 flex items-center justify-center gap-2">
                            <FiShoppingCart /> افزودن به سبد
                        </button>
                        <button onClick={() => buy(true)} className="flex-1 border-2 border-(--primary) text-(--primary) rounded-xl py-2.5 font-bold hover:bg-(--primary) hover:text-white transition">
                            خرید الان
                        </button>
                    </div>

                    <p className="text-xs text-(--text2) mt-4">رنگ: {item.Color}</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5 mt-6">
                <div className="box overflow-hidden">
                    <div className="p-4 text-white font-black" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>توضیح محصول</div>
                    <p className="p-5 text-sm leading-8 text-[#666]">{item.PersianDescription}<br />{item.Abut}</p>
                </div>
                <div className="box overflow-hidden">
                    <div className="p-4 text-white font-black" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>ویژگی‌ها</div>
                    <p className="p-5 text-sm leading-8 text-[#666]">{item.Feature}</p>
                </div>
            </div>

            {same.length > 0 && (
                <div className="mt-10">
                    <h2 className="font-black text-lg mb-4">محصولات مشابه</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {same.map(p => <ProductCard key={p.id} data={p} />)}
                    </div>
                </div>
            )}
        </div>
    );
}