import { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');

  function send(e: any) {
    e.preventDefault();
    if (!name || !email || !text) return;
    alert('پیام شما ثبت شد');
    setName(''); setEmail(''); setText('');
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <form onSubmit={send} className="box p-6 flex-1 w-full">
          <h2 className="font-black mb-5 text-center">پیام خود را ارسال کنید</h2>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="نام کامل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ایمیل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="متن پیام..." className="w-full border rounded-xl p-3 mb-4 text-sm min-h-[140px] border-(--line)" />
          <button className="btn w-full">ارسال پیام</button>
        </form>

        <div className="w-full lg:w-[360px] space-y-4">
          <div className="box p-5">
            <h3 className="font-black mb-3 text-center">راه‌های ارتباطی</h3>
            <p className="text-sm mb-2">تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
            <p className="text-sm mb-2">ایمیل: support@luxbeauty.ir</p>
            <p className="text-sm">آدرس: تهران، ولیعصر، پلاک ۱۲۳</p>
          </div>
          <div className="box p-5">
            <h3 className="font-black mb-2 text-center">ساعات کاری</h3>
            <p className="text-sm flex justify-between py-1"><span>شنبه تا چهارشنبه</span><span>۹ تا ۱۸</span></p>
            <p className="text-sm flex justify-between py-1"><span>پنجشنبه</span><span>۹ تا ۱۶</span></p>
            <p className="text-sm flex justify-between py-1"><span>جمعه</span><span>تعطیل</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}