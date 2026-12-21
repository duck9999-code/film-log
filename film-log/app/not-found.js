import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="empty">
      <h1>영화를 찾을 수 없습니다.</h1>
      <p>존재하지 않는 영화 또는 잘못된 주소입니다.</p>
      <Link className="primary" href="/">영화 목록으로</Link>
    </section>
  );
}
