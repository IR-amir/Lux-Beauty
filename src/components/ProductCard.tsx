import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import type { Product } from '../types';
import type { RootState } from '../app/store';
import { add } from '../app/cartSlice';
import { toggle } from '../app/favSlice';
import { Link } from 'react-router-dom';
function ProductCard({ data }: { data: Product }) {
  const user = useSelector((s: RootState) => s.user.user);
  const favs = useSelector((s: RootState) => s.fav.list);
  const dispatch = useDispatch();
  const go = useNavigate();
  const liked = favs.includes(data.id);

  function buy() {
    if (!user) { go('/login'); return; }
    dispatch(add(data));
  }

  function like() {
    if (!user) { go('/login'); return; }
    dispatch(toggle(data.id));
  }

  return (
    <div className="box overflow-hidden fade hover:-translate-y-1 transition">
      <div className="relative h-[250px] overflow-hidden">
        {data.SpecialOffer?.isNew && (
          <span className="absolute top-3 right-3 z-10 text-xs text-white px-3 py-1 rounded-full bg-(--primary)">جدید</span>
        )}
        {data.Discount && data.Discount.percentage > 0 && (
          <span className="absolute top-3 right-3 z-10 text-xs text-white px-3 py-1 rounded-full bg-(--primary)">
            {data.Discount.percentage}% تخفیف
          </span>
        )}
        <Link to={`/product/${data.id}`}>
          <img src={data.Src} alt={data.Name} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
        </Link>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          <button onClick={like} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
            <FiHeart color={liked ? '#e91e63' : '#333'} />
          </button>
          <button onClick={buy} className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
            <FiShoppingCart />
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col min-h-[240px]">
        <Link to={`/product/${data.id}`} className="hover:text-(--primary) transition">
          <div className="text-sm font-bold text-(--primary) mb-2">{data.Name}</div>
        </Link>
        <div className="flex items-center gap-1 text-yellow-500 mb-2">
          {Array.from({ length: data.Star || 0 }).map((_, i) => <FiStar key={i} size={14} />)}
        </div>
        <div className="flex items-center justify-center gap-2 my-2">
          <span className="font-black">{Number(data.Price).toLocaleString('fa-IR')} تومان</span>
          {data.Discount && data.Discount.percentage > 0 && (
            <span className="text-xs text-gray-400 line-through">{Number(data.Discount.originalPrice).toLocaleString('fa-IR')}</span>
          )}
        </div>
        <p className="text-xs text-(--text2) leading-6 line-clamp-2 mb-3">{data.PersianDescription}</p>
        <button onClick={buy} className="btn mt-auto">افزودن به سبد خرید</button>
      </div>
    </div>
  );
}

export default memo(ProductCard);