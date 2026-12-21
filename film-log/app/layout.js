import Header from '@/components/Header';
import RecordProvider from '@/components/RecordProvider';
import './globals.css';

export const metadata = {
  title: { default: '필름로그 | 나만의 영화 기록장', template: '%s | 필름로그' },
  description: '영화를 찾고 감상 여부와 나만의 한 줄 감상을 기록하는 영화 기록장입니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <RecordProvider>
          <main>{children}</main>
        </RecordProvider>
        <footer>필름로그 · 나만의 영화 기록장</footer>
      </body>
    </html>
  );
}
