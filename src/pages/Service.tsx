import { useState } from 'react';

const tabs = [
  { id: 'faq', name: 'سوالات متداول' },
  { id: 'back', name: 'شرایط بازگردانی' },
  { id: 'pay', name: 'روش‌های پرداخت' },
  { id: 'safe', name: 'حریم خصوصی' },
];

export default function Service() {
  const [tab, setTab] = useState('faq');
  function go(id: string) {
    setTab(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const head = { background: 'linear-gradient(135deg, var(--primary), var(--secondary))' };

  return (
    <div className="max-w-[1200px] mx-auto px-4 pb-10">
      <div className="text-center text-white py-12 md:py-16 rounded-b-[20px] mb-6" style={{ background: 'linear-gradient(135deg, var(--dark), #7a1a5c)' }}>
        <h1 className="text-2xl md:text-4xl font-black mb-3">خدمات مشتریان</h1>
        <p className="text-sm opacity-90">همه قوانین و راهنما اینجاست</p>
      </div>

      <div className="sticky top-[70px] z-30 bg-white/95 backdrop-blur border-b-2 border-(--line) py-3 mb-8">
        <div className="flex gap-2 overflow-x-auto justify-start md:justify-center">
          {tabs.map(t => (
            <button key={t.id} onClick={() => go(t.id)}
              className={`whitespace-nowrap text-sm px-5 py-2.5 rounded-full transition hover:-translate-y-0.5 ${tab === t.id ? 'text-white' : 'bg-(--light)'}`}
              style={tab === t.id ? head : {}}>
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div id="faq" className="box overflow-hidden mb-5">
        <div className="p-5 text-white font-black" style={head}>سوالات متداول</div>
        <div className="p-5 md:p-7">
          <p className="font-bold mb-2">ارسال چقدر طول می‌کشد؟</p>
          <p className="text-sm text-[#666] leading-7 mb-4">تهران ۱ تا ۲ روز، شهرستان ۳ تا ۵ روز.</p>
          <p className="font-bold mb-2">محصولات اورجینال است؟</p>
          <p className="text-sm text-[#666] leading-7">بله، همه دارای ضمانت اصالت هستند.</p>
        </div>
      </div>

      <div id="back" className="box overflow-hidden mb-5">
        <div className="p-5 text-white font-black" style={head}>شرایط بازگردانی</div>
        <div className="p-5 md:p-7 grid md:grid-cols-3 gap-4">
          <div className="border-l-4 border-(--primary) bg-(--light) rounded-lg p-4 hover:-translate-y-1 transition"><h4 className="font-bold text-sm mb-2">مهلت ۷ روزه</h4><p className="text-sm text-[#666]">در صورت عدم رضایت پس بده.</p></div>
          <div className="border-l-4 border-(--primary) bg-(--light) rounded-lg p-4 hover:-translate-y-1 transition"><h4 className="font-bold text-sm mb-2">بسته‌بندی سالم</h4><p className="text-sm text-[#666]">کالا باز نشده و سالم باشد.</p></div>
          <div className="border-l-4 border-(--primary) bg-(--light) rounded-lg p-4 hover:-translate-y-1 transition"><h4 className="font-bold text-sm mb-2">پس گرفتن پول</h4><p className="text-sm text-[#666]">طی ۳ روز کاری برمی‌گردد.</p></div>
        </div>
      </div>

      <div id="pay" className="box overflow-hidden mb-5">
        <div className="p-5 text-white font-black" style={head}>روش‌های پرداخت</div>
        <p className="p-5 md:p-7 text-sm text-[#666] leading-7">پرداخت آنلاین امن و پرداخت در محل برای تهران.</p>
      </div>

      <div id="safe" className="box overflow-hidden">
        <div className="p-5 text-white font-black" style={head}>حریم خصوصی</div>
        <p className="p-5 md:p-7 text-sm text-[#666] leading-7">اطلاعاتت فقط برای سفارش است و به کسی داده نمی‌شود.</p>
      </div>
    </div>
  );
}