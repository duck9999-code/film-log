import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo"><span className="logo-mark">▶</span> 필름로그</Link>
        <nav>
          <Link href="/">영화 목록</Link>
          <Link href="/favorites">나의 기록</Link>
          <Link href="/about">소개</Link>
        </nav>
      </div>
    </header>
  );
}
