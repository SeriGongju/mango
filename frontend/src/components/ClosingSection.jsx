import { useRef, useState } from "react";
import "./ClosingSection.css";

export default function ClosingSection({
  videoSrc,
  posterSrc,
  vehiclesHref,
  captionsSrc,
}) {
  const videoRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  async function handlePlay() {
    const video = videoRef.current;

    try {
      await video.play();
    } catch {
      setHasStarted(true);
      video.focus();
    }
  }

  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing__inner layout-inner">
        <header className="closing__intro">
          <h2 id="closing-title">영상으로 만나는 망고카</h2>
          <p>
            차량 구매부터 선적까지, 망고카의 실제 거래 과정을 영상으로
            확인해 보세요.
          </p>
        </header>

        <div className="closing__media">
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            controls
            playsInline
            preload="none"
            aria-label="망고카 차량 구매 및 선적 과정 소개 영상"
            onPlay={() => setHasStarted(true)}
          >
            {captionsSrc && (
              <track
                kind="captions"
                src={captionsSrc}
                srcLang="ko"
                label="한국어"
              />
            )}
          </video>

          {!hasStarted && (
            <button
              type="button"
              className="closing__play"
              aria-label="망고카 소개 영상 재생"
              onClick={handlePlay}
            >
              <span aria-hidden="true">▶</span>
            </button>
          )}
        </div>

        <div className="closing__cta">
          <h3>
            글로벌 중고차 거래의시작, 망고카
          </h3>
          <p>망고카에서 다양한 한국 중고차를 만나보세요.</p>

          <a className="closing__link" href={vehiclesHref}>
            차량 둘러보기 <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}