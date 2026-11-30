import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../app/userSlice';
import { findUser } from '../api/client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const dispatch = useDispatch();
  const go = useNavigate();

  async function enter(e: any) {
    e.preventDefault();
    if (!email || pass.length < 4) { alert('ایمیل و رمز را کامل وارد کن'); return; }
    try {
      const u = await findUser(email);
      if (!u || u.password !== pass) { alert('کاربر یافت نشد'); return; }
      dispatch(login({ id: u.id, fullname: u.fullname, email: u.email, Status: u.Status }));
      go('/');
    } catch { alert('خطا در ورود'); }
  }

  return (
    <div className="max-w-[900px] mx-auto px-4 my-10">
      <div className="box overflow-hidden flex flex-col md:flex-row">
        <div className="hidden md:flex flex-1 items-center justify-center p-10 text-white text-center bg-(--dark)">
          <div>
            <h2 className="text-2xl font-black mb-3">خوش آمدی به لوکس‌بیوتی</h2>
            <p className="text-sm opacity-80">وارد شو و از تخفیف‌ها استفاده کن</p>
          </div>
        </div>
        <form onSubmit={enter} className="flex-1 p-6 md:p-8">
          <h1 className="font-black text-lg mb-1">ورود به حساب</h1>
          <p className="text-xs text-(--text2) mb-5">ایمیل و رمزت را وارد کن</p>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ایمیل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <input value={pass} onChange={e => setPass(e.target.value)} placeholder="رمز عبور" type="password" className="w-full border rounded-xl p-3 mb-4 text-sm border-(--line)" />
          <button className="btn w-full">ورود</button>
          <p className="text-xs text-center mt-4">حساب نداری؟ <Link to="/signup" className="font-bold text-(--primary)">ثبت‌نام</Link></p>
        </form>
      </div>
    </div>
  );
}