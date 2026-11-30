import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-black text-(--primary)">404</h1>
      <p className="mt-3 text-(--text2)">این صفحه پیدا نشد</p>
      <Link to="/" className="btn mt-6 inline-block">برگشت به خانه</Link>
    </div>
  );
}