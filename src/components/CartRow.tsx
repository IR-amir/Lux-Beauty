import { useDispatch } from 'react-redux';
import { FiTrash2 } from 'react-icons/fi';
import type { CartItem } from '../types';
import { del, change } from '../app/cartSlice';

export default function CartRow({ item }: { item: CartItem }) {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col sm:flex-row gap-4 py-4 border-b last:border-0 border-(--line)">
      <img src={item.Src} alt={item.Name} loading="lazy" className="w-full sm:w-[110px] h-[140px] sm:h-[110px] object-cover rounded-xl" />
      <div className="flex-1">
        <p className="font-bold text-sm">{item.Name}</p>
        <p className="text-xs text-(--text2) mt-1">{item.Brand}</p>
        <p className="font-black mt-2 text-sm">{Number(item.Price).toLocaleString('fa-IR')} تومان</p>
      </div>
      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3">
        <button onClick={() => dispatch(del(item.id))} className="text-red-500"><FiTrash2 /></button>
        <div className="flex items-center gap-2 bg-(--bg) border border-(--line) rounded-full px-2 py-1">
          <button onClick={() => dispatch(change({ id: item.id, num: 1 }))} className="w-7 h-7 rounded-full bg-white shadow text-lg leading-none">+</button>
          <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
          <button onClick={() => dispatch(change({ id: item.id, num: -1 }))} className="w-7 h-7 rounded-full bg-white shadow text-lg leading-none">-</button>
        </div>
      </div>
    </div>
  );
}