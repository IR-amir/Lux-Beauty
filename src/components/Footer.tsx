import { Link } from 'react-router-dom';
import { FiSend, FiInstagram } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="mt-16 text-white bg-(--dark)">
      <div className="max-w-[1200px] mx-auto px-4 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-black mb-4">درباره ما</h3>
          <p className="text-sm opacity-80 leading-7">لوکس‌بیوتی با بیش از ۱۰ سال سابقه، ارائه‌دهنده بهترین محصولات آرایشی و بهداشتی با ضمانت اصالت.</p>
          <div className="flex gap-3 mt-4">
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><FiInstagram /></span>
            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><FiSend /></span>
          </div>
        </div>
        <div>
          <h3 className="font-black mb-4">لینک‌های مفید</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/">صفحه اصلی</Link></li>
            <li><Link to="/about">درباره ما</Link></li>
            <li><Link to="/products">محصولات</Link></li>
            <li><Link to="/blog">وبلاگ</Link></li>
            <li><Link to="/contact">تماس با ما</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-black mb-4">خدمات مشتریان</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/service">سوالات متداول</Link></li>
            <li><Link to="/service">شرایط بازگرداندن کالا</Link></li>
            <li><Link to="/service">حریم خصوصی</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-black mb-4">خبرنامه</h3>
          <form onSubmit={e => e.preventDefault()} className="flex">
            <input className="flex-1 px-4 py-2.5 rounded-r-full text-sm text-black" placeholder="آدرس ایمیل شما" />
            <button className="px-4 rounded-l-full bg-(--primary)"><FiSend /></button>
          </form>
        </div>
      </div>
      <p className="text-center text-xs opacity-60 pb-6">کلیه حقوق متعلق به لوکس‌بیوتی می‌باشد © ۱۴۰۳</p>
    </footer>
  );
}