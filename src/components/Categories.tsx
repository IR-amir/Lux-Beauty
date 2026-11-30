import { Link } from 'react-router-dom';

type Props = {
  data: any;
};

export default function Categories({ data }: Props) {
  const list = [
    { name: 'آرایش صورت', link: '/makeup', img: data?.Makeup?.img, count: data?.Makeup?.count || 0 },
    { name: 'مراقبت پوست', link: '/skincare', img: data?.SkinCare?.img, count: data?.SkinCare?.count || 0 },
    { name: 'مراقبت مو', link: '/haircare', img: data?.HairCare?.img, count: data?.HairCare?.count || 0 },
    { name: 'عطر و ادکلن', link: '/fragrance', img: data?.Fragrance?.img, count: data?.Fragrance?.count || 0 }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-xl font-black mb-6 text-center">دسته‌بندی محصولات</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((c) => (
            <Link key={c.link} to={c.link} className="relative rounded-2xl overflow-hidden h-[250px] group box">
              <img src={c.img} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute bottom-0 inset-x-0 p-5 text-white bg-gradient-to-t from-black/70 to-transparent">
                <h3 className="font-black">{c.name}</h3>
                <p className="text-xs opacity-90">{c.count} محصول</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}