# 설교 기록부

언제 어디서 누구에게 설교했는지 달력에 기록하고, PDF 원고를 Word로 바꿔 두 파일로 함께 보관하는 웹 앱입니다. 누구나 자기 휴대폰·태블릿·PC에 설치해서 자기 설교를 기록할 수 있습니다.

- 앱 주소: https://sam8282911-ai.github.io/record/
- 개발: 총신신대원 황성민 전도사 · 8282911a@naver.com
- 개인정보 처리방침: https://sam8282911-ai.github.io/record/privacy.html
- 질문·후기 게시판: https://sam8282911-ai.github.io/board/?app=record

## 설치 방법

- 안드로이드 휴대폰·태블릿: Chrome으로 열고 ⋮ 메뉴 → 「앱 설치」 또는 「홈 화면에 추가」
- 아이폰·아이패드: Safari로 열고 공유 버튼 → 「홈 화면에 추가」. 먼저 추가한 뒤 홈 화면의 앱에서 기록을 시작하세요.
- PC: Chrome이나 Edge로 열고 주소창 오른쪽의 설치 아이콘

카카오톡 안에서 열렸으면 Chrome이나 Safari로 다시 열어야 설치됩니다. 한 번 설치하면 인터넷이 없어도 열립니다.

## 기록은 어디에 저장되나요

쓰시는 기기 안에만 저장됩니다. 이 저장소(GitHub)나 개발자에게는 보내지 않습니다. 앱의 「백업」에서 백업할 곳을 고르세요.

- 구글 드라이브: 내 드라이브에 「설교 기록부 백업」 폴더를 만들어 저장합니다.
- 내 서버: 앱에서 받은 `sermon-backup.php`를 내 웹호스팅이나 NAS에 올리고 주소를 적습니다. PHP 5.6 이상(7.4와 8.3에서 시험)과 https 주소가 필요합니다.
- 컴퓨터 폴더: PC의 Chrome이나 Edge에서 폴더를 고릅니다. 구글 드라이브 폴더, NAS, USB도 됩니다.
- 백업 파일: 기록과 PDF·Word를 .zip 파일 하나로 받습니다. 새 기기에서 그대로 불러오면 됩니다.

여러 기기에 같은 백업을 연결하면 기록이 서로 합쳐집니다. 같은 설교를 두 기기에서 고쳤으면 나중에 고친 것이 남고, 먼저 고친 것은 사본으로 남습니다.

## 새 버전 올리는 법 (관리자용)

1. 고친 파일(대개 `index.html`)을 올립니다.
2. `sw.js` 위쪽의 `VERSION`을 하나 올려서(예: `v2` → `v3`) 함께 올립니다. 그래야 모든 기기에 새 버전 알림이 뜹니다.
3. `index.html`에 있는 「버전 v2」 글자 네 곳도 같은 번호로 바꿉니다. 일부만 바꾸면 개발자 표시가 달라진 것으로 보고 앱이 멈춥니다.

### 구글 드라이브 백업 (2026-12-24에 켬)

`index.html` 위쪽의 `google-client-id`에 구글 클라이언트 ID가 들어 있으면 켜지고, 비우면 앱에 「준비 중」이 나옵니다. [Google Cloud](https://console.cloud.google.com/)에는 아래처럼 등록했습니다. 다시 만들 때도 같은 차례로 하면 됩니다.

1. 프로젝트를 만들고 「Google Drive API」를 사용으로 바꿉니다.
2. 「Google 인증 플랫폼」의 「브랜딩」에 앱 이름 「설교 기록부」와 아래 주소를 넣습니다. 로고를 올리면 구글 심사를 받아야 하므로 넣지 않습니다.
   - 애플리케이션 홈페이지: `https://sam8282911-ai.github.io/record/`
   - 개인정보처리방침 링크: `https://sam8282911-ai.github.io/record/privacy.html`
   - 승인된 도메인: `sam8282911-ai.github.io`
3. 「대상」을 「외부」로 하고, 「앱 게시」를 눌러 「프로덕션」으로 바꿉니다.
4. 「데이터 액세스」에 범위 `https://www.googleapis.com/auth/drive.file` 하나만 넣습니다.
5. 「클라이언트」에서 「웹 애플리케이션」을 만들고 아래 주소를 넣습니다.
   - 승인된 JavaScript 원본: `https://sam8282911-ai.github.io`
   - 승인된 리디렉션 URI: `https://sam8282911-ai.github.io/record/`
6. 나온 클라이언트 ID(`…apps.googleusercontent.com`)를 `index.html`에 넣고, 위의 「새 버전 올리는 법」대로 올립니다. 클라이언트 ID는 공개되어도 되는 값입니다. 「클라이언트 보안 비밀번호」는 쓰지 않으니 어디에도 올리지 마세요.

## 함께 쓰는 공개 부품

- [PDF.js](https://mozilla.github.io/pdf.js/) (Apache License 2.0, `lib/LICENSE-pdfjs.txt`): PDF 읽기
- [JSZip](https://stuk.github.io/jszip/) (MIT License, `lib/LICENSE-jszip.txt`): Word 파일 만들기

## 저작권

© 2026 황성민. All rights reserved. 자세한 내용은 [LICENSE](LICENSE)를 보세요.

개발자 표시를 지우거나 바꾸면 앱이 멈춥니다. 멈춰도 저장한 기록은 지워지지 않습니다.
