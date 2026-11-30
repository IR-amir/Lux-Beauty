export default function About() {
  const boxs = [
    { id: 1, name: 'ضمانت اصالت کالا', text: 'همه محصولات مستقیم از نماینده رسمی تهیه می‌شوند.' },
    { id: 2, name: 'ارسال سریع', text: 'ارسال به سراسر کشور با بسته‌بندی امن و سریع.' },
    { id: 3, name: 'پشتیبانی 24/7', text: 'مشاوره تخصصی زیبایی در همه ساعات روز.' },
  ];

  return (
    <div className="max-w-[1000px] mx-auto px-4 py-10">
      <div className="text-center mb-8 fade">
        <h1 className="text-2xl font-black text-(--primary)">درباره ما</h1>
        <p className="text-sm text-(--text2) mt-2">فروشگاه تخصصی لوازم آرایشی اورجینال</p>
      </div>

      <div className="box p-6 md:p-8 mb-6 fade">
        <h2 className="font-black mb-3">معرفی فروشگاه</h2>
        <p className="text-sm leading-8 text-(--text2)">
          فروشگاه ما با بیش از یک دهه تجربه در ارائه لوازم آرایشی اورجینال، تلاش کرده
          تا با برندهای معتبر جهانی نیاز زیبایی شما را برطرف کند. کیفیت و اصالت کالا را تضمین می‌کنیم.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {boxs.map((b) => (
          <div key={b.id} className="box p-5 text-center fade">
            <h3 className="font-black mb-2">{b.name}</h3>
            <p className="text-xs leading-6 text-(--text2)">{b.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}