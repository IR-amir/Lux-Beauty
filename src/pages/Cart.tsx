import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import CartRow from '../components/CartRow';

export default function Cart() {
  const user = useSelector((s: RootState) => s.user.user);
  const list = useSelector((s: RootState) => s.cart.list);
  const go = useNavigate();

  if (!user) {
    go('/login');
    return null;
  }

  const all = useMemo(() => list.reduce((s, x) => s + x.Price * x.quantity, 0), [list]);
  const old = useMemo(() => list.reduce((s, x) => s + (x.Discount?.originalPrice || x.Price) * x.quantity, 0), [list]);
  const off = old - all;
  const ship = all === 0 || all > 200000 ? 0 : 30000;
  const last = all + ship;

  return (
    <div className="max-w-[1200px] mx-auto px-4 mt-6">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <h1 className="text-xl font-black">سبد خرید شما ({list.length})</h1>
        <Link to="/products" className="text-sm font-bold text-(--primary)">ادامه خرید</Link>
      </div>

      {all > 200000 && (
        <div className="box p-4 mb-5 text-sm">خرید شما شامل ارسال رایگان شد</div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="box p-4 flex-1 w-full">
          {list.length === 0 ? (
            <p className="text-center py-12 text-(--text2)">سبد خرید شما خالی است</p>
          ) : list.map(x => <CartRow key={x.id} item={x} />)}
        </div>

        <div className="box p-5 w-full lg:w-[340px] shrink-0 lg:sticky lg:top-24">
          <p className="font-black mb-4">خلاصه سفارش</p>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-(--text2)">قیمت کالاها</span>
            <span>{old.toLocaleString('fa-IR')} تومان</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-(--text2)">تخفیف</span>
            <span>-{off.toLocaleString('fa-IR')}</span>
          </div>
          <div className="flex justify-between text-sm mb-4">
            <span className="text-(--text2)">ارسال</span>
            <span>{ship.toLocaleString('fa-IR')}</span>
          </div>
          <div className="flex justify-between font-black border-t pt-4 border-(--line)">
            <span>قابل پرداخت</span>
            <span>{last.toLocaleString('fa-IR')} تومان</span>
          </div>
          <button disabled={list.length === 0} className="btn w-full mt-5">ادامه فرآیند خرید</button>
        </div>
      </div>
    </div>
  );
}