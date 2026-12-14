# THE CALLA 공식 홈페이지

현재 완성된 원페이지의 독립 배포본입니다. HTML, CSS, 자바스크립트, 폰트, 사진, 영상을 모두 포함합니다. 빌드나 패키지 설치, 환경 변수 없이 작동합니다.

## Vercel 배포

1. ZIP을 풀고 `vercel.json`과 `public` 폴더가 나란히 있는 위치를 프로젝트 루트로 사용하세요.
2. 별도의 홈페이지용 Git 저장소에 이 폴더의 내용을 올린 후 Vercel에서 새 프로젝트로 가져오세요. 기존 `report.thecalla.kr` 리포트 프로젝트는 그대로 두세요.
3. 설정은 `vercel.json`에 들어 있습니다. 프레임워크는 **Other**, 설치 및 빌드 명령은 빈 값, 출력 폴더는 **public**입니다.
4. 배포 주소에서 PC와 모바일 영상, 일시정지 버튼, FAQ, 두 구매 버튼, 수료증 확대를 확인한 뒤 공식 도메인 `thecalla.kr`을 홈페이지 프로젝트에 연결하세요.

Vercel CLI를 쓰는 경우 프로젝트 루트에서 아래 두 명령을 차례로 실행할 수 있습니다. 첫 명령에서 새 프로젝트를 선택하고, 미리보기를 확인한 뒤 두 번째 명령으로 운영 배포하세요.

```sh
npx vercel
npx vercel --prod
```

## 로컬 미리보기

Python 3가 설치된 컴퓨터에서 프로젝트 루트로 이동해 다음 명령을 실행한 뒤 [미리보기](http://localhost:8080/)를 여세요.

```sh
python3 -m http.server 8080 --directory public
```

## 파일 안내

- `public/index.html`에 화면 본문, 구매 링크, SEO 메타데이터, Organization · WebSite · Product · FAQPage 구조화 데이터가 들어 있습니다.
- `public/main.css`에 레이아웃, 색상, 반응형 스타일과 모션을 정의했습니다.
- `public/cinema.js`는 영상 재생과 스크롤 애니메이션을 처리합니다. FAQ는 HTML의 details 요소로 열고 닫습니다.
- `public/assets/`에 웹 폰트와 라이선스, 로고, 사진, 리포트 예시, 가로·세로 영상과 각각의 첫 장면이 들어 있습니다. Pretendard와 Noto Serif KR은 현재 페이지에서 쓰는 글자를 중심으로 구성한 버전입니다.
- `public/robots.txt`와 `public/sitemap.xml`은 공식 도메인 기준입니다. 다른 도메인을 사용할 경우 이 두 파일과 HTML의 대표 주소, 공유 이미지 주소, 구조화 데이터를 함께 수정하세요.

- `public/certificate.js`는 강의 수료증을 여는 기능을 처리합니다.

## 사진과 영상 교체

`public/assets` 폴더에서 원하는 파일 하나만 같은 이름과 형식으로 교체하면 됩니다. 확장자만 바꾸면 파일 형식은 바뀌지 않습니다. 이미지 설명은 `public/index.html`에서 해당 파일명 옆의 `alt`에 적어 주세요.

| 화면 | 파일 | 표시 기준 |
| --- | --- | --- |
| 가로형 영상과 첫 장면 | wide.mp4, wide.jpg | 화면을 가득 채움 |
| 세로형 영상과 첫 장면 | tall.mp4, tall.jpg | 세로 및 정사각 화면을 가득 채움 |
| 브랜드 철학 | walk.webp | 산책길 |
| 질문 설계 | approach.webp | 카라꽃과 화병 |
| 강의 수료 이력 | course-certificate.webp | 원본 팝업 |
| 14일 이용 방법 | day.webp | 펼친 기록지 |
| 개인별 리포트 | summary.webp | 전체 화면 비율 유지 |
| 일상 화보 | work.webp, study.webp, tea.webp | 각각 독립된 사진 |
| 상품 | program.jpg | 원본 전체와 검색 공유 사진 |
| 마무리 | evening.webp | 두 송이 카라꽃 |
| 로고 | logo.webp | 기존 심볼 위치에 맞춘 전용 파일 |

`public/media.css` 상단에는 PC용, 하단에는 모바일용 설정이 있습니다. 원하는 파일명으로 검색하세요. 사진의 중심을 오른쪽으로 옮길 때는 `--focus: 70% 50%`처럼 첫 값을 키우고, 아래를 더 보이려면 두 번째 값을 키웁니다. 비율을 바꾸려면 `--ratio: 4 / 5`처럼 가로와 세로를 입력합니다. 사진 영역 크기를 유지하려면 비율은 그대로 두고 초점만 조절하세요. 전체 상품과 리포트는 원본을 모두 보여 주기 때문에 화면과 비율이 다르면 여백이 생길 수 있습니다.

영상은 음소거 H.264 MP4 형식으로 준비하고 같은 화면의 첫 장면을 JPG로 함께 교체해 주세요. 모션을 줄인 기기와 자동 재생이 제한된 환경에서는 첫 장면이 보입니다. 상품 공유 사진을 교체했다면 HTML의 공유 이미지 크기도 확인하세요.

수료증 팝업의 흰 테두리 여백은 기존 원본에 맞춘 상태입니다. 새 원본의 여백이 다르면 `main.css`의 `.cert-paper img`에서 너비를 100%, 왼쪽 여백을 0으로 먼저 맞추세요.

## 공개 전 확인

- 수료증 원본에 영문 이름과 수료 확인 주소가 표시됩니다. 공개 배포 시 방문자가 이 정보를 볼 수 있습니다.

- [스마트스토어 상품](https://smartstore.naver.com/the_calla/products/12417237765)의 공개 상태, 가격 45,900원과 비로그인 구매 동선을 확인하세요.
- 사업자등록번호, 사업장 주소, 공식 이메일은 포함되어 있지 않습니다.
- 상품 정보나 FAQ를 수정할 때는 화면 본문과 같은 HTML 상단의 JSON-LD를 함께 수정하세요.
- 공식 도메인을 연결한 뒤 [robots.txt](https://thecalla.kr/robots.txt)와 [sitemap.xml](https://thecalla.kr/sitemap.xml)을 확인하세요.

[Vercel 정적 배포 설정 참고](https://vercel.com/docs/builds/configure-a-build)
