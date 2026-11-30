import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Forgot() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  function send(e: any) {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
  }

  return (
    <div className="max-w-[900px] mx-auto px-4 my-10">
      <div className="box overflow-hidden flex flex-col md:flex-row">
        <div className="hidden md:flex flex-1 items-center justify-center p-10 text-white text-center bg-(--dark)">
          <div>
            <h2 className="text-2xl font-black mb-3">بازیابی رمز</h2>
            <p className="text-sm opacity-80">ایمیلت را بزن تا لینک بفرستیم</p>
          </div>
        </div>
        <form onSubmit={send} className="flex-1 p-6 md:p-8">
          <h1 className="font-black text-lg mb-1">فراموشی رمز</h1>
          {!done ? (
            <>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ایمیل" className="w-full border rounded-xl p-3 my-4 text-sm border-(--line)" />
              <button className="btn w-full">ارسال لینک</button>
            </>
          ) : (
            <div className="box p-4 my-4 text-sm text-center">لینک بازیابی به {email} فرستاده شد</div>
          )}
          <p className="text-xs text-center mt-4"><Link to="/login" className="font-bold text-(--primary)">برگشت به ورود</Link></p>
        </form>
      </div>
    </div>
  );
}