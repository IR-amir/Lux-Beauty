import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { login } from '../app/userSlice';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [rep, setRep] = useState('');
  const dispatch = useDispatch();
  const go = useNavigate();

  async function send(e: any) {
    e.preventDefault();
    if (!name || !email.includes('@')) { alert('نام و ایمیل معتبر نیست'); return; }
    if (pass.length < 8) { alert('رمز باید ۸ حرف باشد'); return; }
    if (pass !== rep) { alert('تکرار رمز درست نیست'); return; }
    const data = {
      id: crypto.randomUUID(),
      fullname: name,
      email,
      password: pass,
      Favorite: [],
      shoppingCart: [],
      Status: 'User'
    };
    try {
      await axios.post('http://localhost:3001/User', data);
      dispatch(login({ id: data.id, fullname: name, email, Status: 'User' }));
      go('/');
    } catch { alert('خطا در ثبت‌نام'); }
  }

  return (
    <div className="max-w-[900px] mx-auto px-4 my-10">
      <div className="box overflow-hidden flex flex-col md:flex-row">
        <div className="hidden md:flex flex-1 items-center justify-center p-10 text-white text-center bg-(--dark)">
          <div>
            <h2 className="text-2xl font-black mb-3">به خانواده ما بپیوند</h2>
            <p className="text-sm opacity-80">ثبت‌نام کن و تخفیف بگیر</p>
          </div>
        </div>
        <form onSubmit={send} className="flex-1 p-6 md:p-8">
          <h1 className="font-black text-lg mb-5">ساخت حساب</h1>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="نام کامل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ایمیل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <input value={pass} onChange={e => setPass(e.target.value)} placeholder="رمز عبور" type="password" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <input value={rep} onChange={e => setRep(e.target.value)} placeholder="تکرار رمز" type="password" className="w-full border rounded-xl p-3 mb-4 text-sm border-(--line)" />
          <button className="btn w-full">ثبت‌نام</button>
          <p className="text-xs text-center mt-4">حساب داری؟ <Link to="/login" className="font-bold text-(--primary)">ورود</Link></p>
        </form>
      </div>
    </div>
  );
}