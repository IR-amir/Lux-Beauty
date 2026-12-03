import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../app/userSlice';
import { findUser } from '../api/Client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [code, setCode] = useState('');
  const [make, setMake] = useState(0);
  const dispatch = useDispatch();
  const go = useNavigate();

  useEffect(() => { setMake(Math.floor(10000 + Math.random() * 90000)); }, []);

  async function enter(e: any) {
    e.preventDefault();
    if (!email || pass.length < 4) { alert('ایمیل و رمز را کامل بزن'); return; }
    if (code !== String(make)) { alert('کد امنیتی اشتباه است'); return; }
    try {
      const u = await findUser(email);
      if (!u || u.password !== pass) { alert('کاربر یافت نشد'); return; }
      dispatch(login({ id: u.id, fullname: u.fullname, email: u.email, Status: u.Status }));
      go('/');
    } catch { alert('خطا در ورود'); }
  }

  return (
    <div className="max-w-[950px] mx-auto px-4 my-10">
      <div className="box overflow-hidden flex flex-col md:flex-row min-h-[520px]">
        <div className="hidden md:flex flex-1 relative flex-col justify-center items-center text-white text-center p-10 overflow-hidden">
          <img src="/Data/img/login/Wb1000870www.tiktarh.com_.jpg" alt="" className="absolute inset-0 h-110" />
         
        </div>
        <form onSubmit={enter} className="flex-1 p-6 md:p-10">
          <h1 className="font-black text-lg">ورود به حساب</h1>
          <p className="text-xs text-(--text2) mt-1 mb-6">اطلاعاتت را وارد کن</p>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ایمیل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <input value={pass} onChange={e => setPass(e.target.value)} placeholder="رمز عبور" type="password" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <div className="bg-(--bg) border border-(--line) rounded-xl p-3 mb-4 text-center">
            <div className="font-black tracking-widest text-lg">{make}</div>
            <button type="button" onClick={() => setMake(Math.floor(10000 + Math.random() * 90000))} className="text-xs text-(--primary) hover:underline mt-1">تازه کردن کد</button>
            <input value={code} onChange={e => setCode(e.target.value)} placeholder="کد بالا را بزن" className="w-full border rounded-lg p-2.5 mt-2 text-sm text-center border-(--line)" />
          </div>
          <button className="btn w-full hover:opacity-90 transition">ورود</button>
          <div className="flex justify-between text-xs mt-4">
            <Link to="/forgot" className="text-(--primary) hover:underline">رمز را فراموش کردی؟</Link>
            <Link to="/signup" className="font-bold hover:text-(--primary)">ثبت‌نام</Link>
          </div>
        </form>
      </div>
    </div>
  );
}