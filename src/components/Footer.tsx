import { Link } from 'react-router-dom';
import { FiSend } from 'react-icons/fi';
import { FaInstagram, FaTelegramPlane, FaWhatsapp, FaTwitter } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="mt-16 text-white bg-(--dark)">
      <div className="max-w-[1200px] mx-auto px-4 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-black mb-4">درباره ما</h3>
          <p className="text-sm opacity-80 leading-7">لوکس‌بیوتی با بیش از ۱۰ سال سابقه، ارائه‌دهنده بهترین محصولات آرایشی با ضمانت اصالت.</p>
          <div className="flex gap-3 mt-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-(--primary) hover:-translate-y-1 transition"><FaInstagram /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-(--primary) hover:-translate-y-1 transition"><FaTelegramPlane /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-(--primary) hover:-translate-y-1 transition"><FaWhatsapp /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-(--primary) hover:-translate-y-1 transition"><FaTwitter /></a>
          </div>
        </div>
        <div>
          <h3 className="font-black mb-4">لینک‌های مفید</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/" className="hover:text-(--primary) hover:pr-2 transition-all">صفحه اصلی</Link></li>
            <li><Link to="/about" className="hover:text-(--primary) hover:pr-2 transition-all">درباره ما</Link></li>
            <li><Link to="/products" className="hover:text-(--primary) hover:pr-2 transition-all">محصولات</Link></li>
            <li><Link to="/blog" className="hover:text-(--primary) hover:pr-2 transition-all">وبلاگ</Link></li>
            <li><Link to="/contact" className="hover:text-(--primary) hover:pr-2 transition-all">تماس با ما</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-black mb-4">خدمات مشتریان</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/service" className="hover:text-(--primary) hover:pr-2 transition-all">سوالات متداول</Link></li>
            <li><Link to="/service" className="hover:text-(--primary) hover:pr-2 transition-all">بازگرداندن کالا</Link></li>
            <li><Link to="/service" className="hover:text-(--primary) hover:pr-2 transition-all">حریم خصوصی</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-black mb-4">خبرنامه</h3>
          <form onSubmit={e => e.preventDefault()} className="flex">
            <input className=" bg-white flex-1 px-4 py-2.5 rounded-r-full text-sm text-black outline-none"  placeholder="ایمیل شما" />
            <button className="px-4 rounded-l-full text-white bg-(--primary) hover:opacity-90 transition"><FiSend /></button>
          </form>
        </div>
      </div>
      <p className="text-center text-xs opacity-60 pb-6">کلیه حقوق متعلق به لوکس‌بیوتی می‌باشد © ۱۴۰۳</p>
    </footer>
  );
}