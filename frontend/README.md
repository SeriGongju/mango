# 망고카 프런트엔드

React + Vite로 구성한 망고카 소개 페이지입니다.

## 로컬 실행

```sh
cd frontend
npm ci
npm run dev
```

## 검증

```sh
npm run lint
npm run build
npm run typecheck
```

타입 검사는 새로 추가한 TypeScript 파일을 대상으로 합니다. 기존 JSX 파일 전체를 검사하지는 않습니다.

## StorySection

`src/components/StorySection.tsx`가 카드 인터랙션의 진입점입니다. `App.jsx`의 기본값은 A입니다.

```tsx
<StorySection />             // A: 카드 충돌과 튕겨 나가는 움직임
<StorySection effect="B" />  // B: 삼각형 조각으로 분해
<StorySection effect="C" />  // C: 가장자리부터 먼지로 흩어지는 분해
```

본문에는 비교용 버튼이나 데모 화면이 없습니다. 카드 내용은 `src/components/story/sources.ts`에서 수정합니다. 제목과 망고카 카드 문구는 `MangoCardInteraction.tsx`에 있습니다.

| 파일 | 역할 |
| --- | --- |
| `StorySection.css` | 레이아웃, 색상, 카드, 파편, 충돌 테두리, 배경 파동, 반응형 스타일 |
| `story/MangoCardInteraction.tsx` | 카드 마크업과 B/C의 조각 구성 |
| `story/useCardAnimation.ts` | 크기 측정, 스크롤 진행률, CSS 타임라인과 대체 동작, 정리 |
| `story/bakeCardCollisions.ts` | A의 충돌 궤적과 접촉 시점을 미리 계산 |
| `story/landingFeedback.ts` | 안착 반동, 진동, 배경 원의 파동과 입자 |
| `hooks/useSmoothScroll.ts` | 문서 전체의 Lenis 스크롤과 기존 GSAP 구간 연결 |

A의 물리 연산은 초기화와 크기 변경 때 실행합니다. 스크롤 중에는 계산한 궤적을 CSS로 재생하며 React 상태를 갱신하지 않습니다. CSS 스크롤 타임라인을 지원하지 않는 브라우저는 `requestAnimationFrame`으로 같은 진행률을 적용합니다. 개발 중 `?js-timeline`을 붙이면 이 대체 동작을 확인할 수 있습니다.

Lenis는 `App`에서 한 번만 호출합니다. 터치는 브라우저 기본 동작을 사용하며 별도 내부 스크롤 영역은 만들지 않습니다. 기존 GSAP 구간은 섹션 높이 변경 후 다시 측정합니다. 모션 줄이기 설정에서는 스크롤 연출을 끄고 카드 네 장을 모두 표시합니다.

안착 파동과 입자는 망고카 카드 뒤의 원에서 퍼집니다. 카드 내부에는 파동 테두리를 두지 않습니다. 모바일에서는 날아가는 카드가 제목을 덮지 않도록 카드 영역 위쪽을 잘라냅니다.

이미지, 먼지 마스크, Pretendard 글꼴과 라이선스는 `src/assets/story/`에 있습니다. 이미지와 마스크는 Vite import, 글꼴은 CSS 상대 경로로 불러옵니다.

## 기존 미디어 파일

현재 저장소에는 `public/section-03.mp4`와 `public/total-care/{inspection,studio,storage}.jpg`가 없습니다. 영상과 Total Care 사진을 표시하려면 해당 파일을 추가해야 합니다. StorySection의 이미지와 글꼴은 포함되어 있습니다.

검증 결과와 범위는 [`../docs/VALIDATION.md`](../docs/VALIDATION.md)에 기록합니다.
