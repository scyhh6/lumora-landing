import { Link } from 'react-router-dom';

export default function Community() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center relative flex items-center justify-center"
      style={{
        backgroundImage: `url("/lumora-landing/20261208-143441.png")`
      }}
    >
      {/* 暗色蒙版，文字更清楚 */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl text-white mb-6 font-serif">欢迎来到UNNC！！</h1>
        <p className="text-white/90 text-lg mb-8">Community</p>
        <Link
          to="/"
          className="inline-block border border-white text-white px-6 py-2 rounded hover:bg-white hover:text-black transition"
        >
          ← 返回首页
        </Link>
      </div>
    </div>
  );
}

