# 필름로그

영화를 검색하고 즐겨찾기, 감상 완료, 한 줄 감상을 기록하는 Next.js 프로젝트입니다.

## 실행

Node.js 20.9 이상이 필요합니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

```bash
npm run build
npm start
```

## 주요 주소

| 주소 | 기능 |
| --- | --- |
| / | 영화 목록, 검색, 장르 탭, 감상 통계 |
| /favorites | 즐겨찾기 및 감상 기록 모아보기 |
| /movies/1 | 영화 상세, 한 줄 감상 저장 |
| /about | 프로젝트 소개 |
| /api/movies | 영화 JSON 데이터 |
| /api/movies?genre=sf | 장르별 API 응답 |

영화 데이터는 data/movies.js에 있으며 기록은 브라우저의 localStorage에 저장됩니다.

## 배포

GitHub에 film-log 이름의 빈 저장소를 만든 후 이 폴더에서 아래 명령을 실행합니다.

```bash
git init
git add .
git commit -m "Complete film log"
git branch -M main
git remote add origin https://github.com/내아이디/film-log.git
git push -u origin main
```

Vercel에 GitHub 계정으로 로그인하고 Add New > Project에서 film-log 저장소를 선택합니다. Framework Preset을 Next.js로 확인하고 Deploy를 누릅니다.
