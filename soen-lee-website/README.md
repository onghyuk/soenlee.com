# Soen Lee / 이 손

HTML, CSS, JavaScript만 사용하는 정적 웹사이트입니다. 별도 설치, 빌드, 서버가 필요 없습니다.

## 편집
- 현재 전시 사진을 images/current.jpg로 저장합니다.
- content.js에서 exhibition.images를 다음처럼 바꿉니다.
  images: [{ src: "images/current.jpg", alt: "전시 전경", credit: "", position: "center", mobilePosition: "center", textColor: "light" }],
- 사진은 화면 전체를 채우며 원본 비율을 유지하고, 일부 잘릴 수 있습니다. position과 mobilePosition을 "50% 40%" 같은 값으로 지정해 구도를 조정할 수 있습니다. 밝은 사진이면 textColor를 "dark"로 변경합니다.
- exhibition의 title, exhibition, venue를 수정합니다.
- CV는 cv.sections에 확인된 항목을 입력하거나 cv.pdf에 PDF 경로(예: "cv.pdf")를 지정합니다.
- contact.email 및 contact.instagram에 이메일과 인스타그램 전체 주소를 넣습니다.
- style.css로 글꼴과 여백을 조절합니다.
- index.html을 브라우저에서 열어 로컬 확인이 가능합니다.

## GitHub Pages 배포
ZIP의 내용물을 GitHub 저장소 루트(index.html이 바로 보이도록)에 올려 커밋합니다.
Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.
개인 사이트(사용자명.github.io) 또는 일반 프로젝트 저장소 모두 상대 경로를 사용하므로 동작하도록 구성했습니다.
공개하기 전에 연락처, CV, 실제 이미지 사용권 및 내용 확인을 권장합니다.
