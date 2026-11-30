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

  return (
    <div className="max-w-[1000px] mx-auto px-4 py-6">
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => go(t.id)}
            className={`whitespace-nowrap text-sm px-4 py-2 rounded-full border ${tab === t.id ? 'text-white bg-(--primary)' : 'border-(--line) bg-white'}`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div id="faq" className="box p-6 mb-5">
        <h2 className="font-black mb-3">سوالات متداول</h2>
        <p className="text-sm leading-7 text-(--text2)">ارسال در تهران ۱ تا ۲ روز و در شهرستان ۳ تا ۵ روز است. همه محصولات اورجینال و دارای ضمانت هستند.</p>
      </div>
      <div id="back" className="box p-6 mb-5">
        <h2 className="font-black mb-3">شرایط بازگردانی</h2>
        <p className="text-sm leading-7 text-(--text2)">۷ روز فرصت بازگشت داری. کالا باید باز نشده و در بسته‌بندی اصلی باشد.</p>
      </div>
      <div id="pay" className="box p-6 mb-5">
        <h2 className="font-black mb-3">روش‌های پرداخت</h2>
        <p className="text-sm leading-7 text-(--text2)">پرداخت آنلاین امن و پرداخت در محل برای تهران.</p>
      </div>
      <div id="safe" className="box p-6 mb-5">
        <h2 className="font-black mb-3">حریم خصوصی</h2>
        <p className="text-sm leading-7 text-(--text2)">اطلاعات تو فقط برای سفارش استفاده می‌شود و به کسی داده نمی‌شود.</p>
      </div>
    </div>
  );
}