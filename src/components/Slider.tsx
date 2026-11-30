import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 0,
    title: 'مجموعه جدید محصولات تابستانی',
    text: 'محصولات مراقبتی مخصوص فصل گرم با ۳۰٪ تخفیف ویژه',
    link: '/haircare',
    btn: 'مشاهده مجموعه',
    img: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
  },
  {
    id: 1,
    title: 'لوازم آرایشی حرفه‌ای',
    text: 'با کیفیت بالا و قیمت مناسب برای هر سلیقه‌ای',
    link: '/products',
    btn: 'خرید محصولات',
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
  },
  {
    id: 2,
    title: 'تخفیف‌های پایان فصل',
    text: 'فرصت استثنایی برای خرید با ۲۰٪ تخفیف',
    link: '/discount',
    btn: 'مشاهده تخفیف‌ها',
    img: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
  }
];

export default function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((v) => (v + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[520px] md:h-[600px] overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 flex items-center transition-opacity duration-700 ${i === index ? 'opacity-100 z-10' : 'opacity-0'}`}
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,.35)), url(${s.img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="w-full md:w-1/2 px-[5%] text-white">
            <h2 className="text-3xl md:text-5xl font-black leading-tight mb-4">{s.title}</h2>
            <p className="mb-6 opacity-90">{s.text}</p>
            <Link to={s.link} className="btn inline-block">{s.btn}</Link>
          </div>
        </div>
      ))}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full ${i === index ? 'bg-white scale-125' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
}