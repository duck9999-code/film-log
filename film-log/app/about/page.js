import Link from 'next/link';

export const metadata = { title: '서비스 소개' };

export default function About() {
  return (
    <>
      <section className="hero">
        <h1>필름로그 소개</h1>
        <p>한 편의 영화가 남긴 작은 여운을 기록하는 공간입니다.</p>
      </section>
      <section className="info-panel">
        <h2>기록하는 방법</h2>
        <ol>
          <li>영화 목록에서 제목이나 감독, 장르로 원하는 영화를 찾아요.</li>
          <li>보고 싶은 영화는 즐겨찾기에, 감상한 영화는 감상 완료로 표시해요.</li>
          <li>상세 페이지에서 한 줄 감상을 작성하고 저장해요.</li>
          <li>나의 기록 페이지에서 저장한 영화와 감상을 확인해요.</li>
        </ol>
        <p>기록은 현재 사용 중인 브라우저에 저장됩니다. 다른 기기와 자동으로 동기화되지는 않습니다.</p>
        <Link className="primary" href="/">영화 둘러보기</Link>
      </section>
    </>
  );
}
