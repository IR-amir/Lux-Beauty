import { useState } from 'react';
import { FaInstagram, FaTelegramPlane, FaWhatsapp, FaTwitter } from 'react-icons/fa';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');

  function send(e: any) {
    e.preventDefault();
    if (!name || !email || !text) return;
    alert('پیام ثبت شد');
    setName(''); setEmail(''); setText('');
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4">
      <div className="text-center text-white py-12 md:py-16 rounded-b-[20px] mb-8" style={{ background: 'linear-gradient(135deg, var(--dark), #7a1a5c)' }}>
        <h1 className="text-2xl md:text-4xl font-black mb-3">تماس با ما</h1>
        <p className="text-sm opacity-90 max-w-[600px] mx-auto">هر سوالی داری بفرست، سریع جواب می‌دیم</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start pb-10">
        <div className="box flex-1 w-full overflow-hidden">
          <div className="p-5 text-white font-black" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            پیام خود را ارسال کنید
          </div>
          <form onSubmit={send} className="p-5 md:p-7">
            <input value={name} onChange={e => setName(e.target.value)} placeholder="نام کامل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="ایمیل" className="w-full border rounded-xl p-3 mb-3 text-sm border-(--line)" />
            <textarea value={text} onChange={e => setText(e.target.value)} placeholder="متن پیام..." className="w-full border rounded-xl p-3 mb-4 text-sm min-h-[150px] border-(--line)" />
            <button className="btn w-full">ارسال پیام</button>
          </form>
        </div>

        <div className="w-full lg:w-[360px] space-y-5">
          <div className="box overflow-hidden">
            <div className="p-5 text-white font-black" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              راه‌های ارتباطی
            </div>
            <div className="p-5">
              <div className="border-l-4 border-(--primary) bg-(--light) rounded-lg p-4 mb-3">
                <h4 className="font-bold text-sm mb-1">تلفن</h4>
                <p className="text-sm text-[#666]">۰۲۱-۱۲۳۴۵۶۷۸</p>
              </div>
              <div className="border-l-4 border-(--primary) bg-(--light) rounded-lg p-4 mb-3">
                <h4 className="font-bold text-sm mb-1">ایمیل</h4>
                <p className="text-sm text-[#666]">support@luxbeauty.ir</p>
              </div>
              <div className="border-l-4 border-(--primary) bg-(--light) rounded-lg p-4">
                <h4 className="font-bold text-sm mb-1">آدرس</h4>
                <p className="text-sm text-[#666]">تهران، ولیعصر، پلاک ۱۲۳</p>
              </div>
            </div>
          </div>

          <div className="box p-5 text-center">
            <h3 className="font-black mb-4">ما را دنبال کنید</h3>
            <div className="flex justify-center gap-3">
              <a href="#" className="w-11 h-11 rounded-full bg-(--light) flex items-center justify-center hover:bg-(--primary) hover:text-white hover:-translate-y-1 transition"><FaInstagram /></a>
              <a href="#" className="w-11 h-11 rounded-full bg-(--light) flex items-center justify-center hover:bg-(--primary) hover:text-white hover:-translate-y-1 transition"><FaTelegramPlane /></a>
              <a href="#" className="w-11 h-11 rounded-full bg-(--light) flex items-center justify-center hover:bg-(--primary) hover:text-white hover:-translate-y-1 transition"><FaWhatsapp /></a>
              <a href="#" className="w-11 h-11 rounded-full bg-(--light) flex items-center justify-center hover:bg-(--primary) hover:text-white hover:-translate-y-1 transition"><FaTwitter /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}