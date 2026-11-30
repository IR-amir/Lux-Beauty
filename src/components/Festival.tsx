import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function getParts(total: number) {
  const day = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minute = Math.floor((total % 3600) / 60);
  const second = total % 60;
  return { day, hours, minute, second };
}

export default function Festival() {
  const [left, setLeft] = useState(7 * 24 * 3600);

  useEffect(() => {
    const t = setInterval(() => {
      setLeft((v) => (v > 0 ? v - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const { day, hours, minute, second } = getParts(left);
  const boxes = [
    { v: day, t: 'روز' },
    { v: hours, t: 'ساعت' },
    { v: minute, t: 'دقیقه' },
    { v: second, t: 'ثانیه' }
  ];

  return (
    <section className="my-20 py-20 text-center text-white relative overflow-hidden bg-(--dark)">
      <div className="max-w-[800px] mx-auto px-4 relative">
        <h2 className="text-3xl font-black mb-3">فروش ویژه پایان فصل</h2>
        <p className="opacity-90 mb-8">تا ۵۰٪ تخفیف برای تمام محصولات برندهای معتبر</p>
        <div className="flex justify-center gap-3 my-10 flex-wrap">
          {boxes.map((b, i) => (
            <div key={i} className="bg-white/15 rounded-2xl px-5 py-4 min-w-[80px]">
              <div className="text-2xl font-black">{b.v}</div>
              <div className="text-xs opacity-80 mt-1">{b.t}</div>
            </div>
          ))}
        </div>
        <Link to="/discount" className="btn inline-block">مشاهده تخفیف‌ها</Link>
      </div>
    </section>
  );
}