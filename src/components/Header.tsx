import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiSearch, FiShoppingBag, FiHeart, FiUser, FiMenu, FiX, FiPhone, FiMail } from 'react-icons/fi';
import type { RootState } from '../app/store';
import { logout } from '../app/userSlice';
import { getShopData } from '../api/Client';
import type { Product } from '../Types';

const links = [
  { name: 'صفحه اصلی', to: '/' },
  { name: 'محصولات', to: '/products' },
  { name: 'آرایش صورت', to: '/makeup' },
  { name: 'مراقبت پوست', to: '/skincare' },
  { name: 'مراقبت مو', to: '/haircare' },
  { name: 'عطر و ادکلن', to: '/fragrance' },
  { name: 'تخفیف‌ها', to: '/discount' },
  { name: 'وبلاگ', to: '/blog' },
  { name: 'تماس با ما', to: '/contact' },
];

export default function Header() {
  const user = useSelector((s: RootState) => s.user.user);
  const cart = useSelector((s: RootState) => s.cart.list);
  const dispatch = useDispatch();
  const go = useNavigate();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [show, setShow] = useState(false);
  const [all, setAll] = useState<Product[]>([]);

  useEffect(() => {
    getShopData().then(d => setAll(d.Products || [])).catch(() => { });
  }, []);

  const list = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return all.filter(p => p.Name?.includes(q)).slice(0, 6);
  }, [query, all]);

  function out() {
    dispatch(logout());
    go('/');
  }

  return (
    <>
      <div className="text-white text-sm bg-(--dark)">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">۰۲۱-۱۲۳۴۵۶۷۸ <FiPhone /></span>
            <span className="hidden sm:flex items-center gap-1">info@luxbeauty.ir <FiMail /></span>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <button onClick={out} className="font-bold hover:text-(--primary) transition">خروج</button>
                <Link to="/fav" className="flex items-center gap-1 hover:text-(--primary) transition">
                  علاقه‌مندی‌ها
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-1 font-bold">
                <Link to="/login" className="hover:text-(--primary) transition">ورود</Link>
                <span>/</span>
                <Link to="/signup" className="hover:text-(--primary) transition">ثبت‌نام</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              <img src="/Data/img/Logo/Logo.png" alt="لوکس‌بیوتی" className="w-full h-full object-contain" />
            </span>
            <h1 className="font-black text-2xl md:text-3xl text-(--primary)">لوکس‌بیوتی</h1>
          </Link>
          <div className="relative hidden md:block w-[320px]">
            <input
              className="w-full rounded-full px-5 py-2.5 text-sm bg-white border-1 focus:border-(--primary) outline-none focus:shadow-[0_0_0_4px_rgba(233,30,99,.15)] placeholder:text-(--text2)"
              placeholder="جستجوی محصولات..."
              value={query}
              onChange={e => { setQuery(e.target.value); setShow(true); }}
            />
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2" />
            {show && query.trim() !== '' && (
              <div className="absolute top-full mt-2 inset-x-0 bg-white rounded-xl shadow-xl overflow-hidden z-50">
                {list.length === 0 ? (
                  <div className="p-4 text-sm text-center text-gray-400">نتیجه‌ای یافت نشد</div>
                ) : list.map(p => (
                  <div key={p.id} onClick={() => setShow(false)} className="flex items-center gap-3 p-2.5 hover:bg-gray-50 cursor-pointer">
                    <img src={p.Src} alt={p.Name} loading="lazy" className="w-12 h-12 rounded-lg object-cover" />
                    <div><div className="text-sm font-bold">{p.Name}</div></div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <Link to="/cart" className="relative text-xl">
                <FiShoppingBag />
                <span className="absolute -top-2 -right-2 w-5 h-5 text-xs text-white rounded-full flex items-center justify-center bg-(--primary)">{cart.length}</span>
              </Link>
            )}
            <button onClick={() => setOpen(true)} className="md:hidden text-xl"><FiMenu /></button>
          </div>
        </div>
        <nav className="hidden md:block border-t border-(--line)">
          <ul className="max-w-[1200px] mx-auto px-4 py-3 flex items-center justify-center gap-7 text-sm font-bold">
            {links.map(l => <li key={l.to}><Link to={l.to} className="hover:text-(--primary)">{l.name}</Link></li>)}
          </ul>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-black/40" onClick={() => setOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-[80%] max-w-[320px] bg-white p-5" onClick={e => e.stopPropagation()}>
            <button onClick={() => setOpen(false)} className="mb-5 text-xl"><FiX /></button>
            {links.map(l => <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block py-2.5 font-bold border-b border-(--line)">{l.name}</Link>)}
          </div>
        </div>
      )}
    </>
  );
}