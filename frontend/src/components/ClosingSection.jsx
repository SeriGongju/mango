import { useRef, useState } from "react";
import { Button } from "./Button";
import { StyledClosingSection } from "./ClosingSection.styles";

export default function ClosingSection({
  videoSrc,
  posterSrc,
  vehiclesHref,
  captionsSrc,
  channelLogoSrc = `${import.meta.env.BASE_URL}mangocar.svg`,
  channelHref = "https://www.youtube.com/@MangoCar",
}) {
  const videoRef = useRef(null);
  const [showControls, setShowControls] = useState(false);
  const channelUrl = channelHref?.replace(/\/+$/, "");

  async function handlePlay() {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
    } catch {
      setShowControls(true);
    }

    video.focus();
  }

  return (
    <StyledClosingSection className="closing" aria-labelledby="closing-title">
      <div className="closing__inner layout-inner">
        {/* <div className="closing__intro">
    <h2 id="closing-title">영상으로 만나는 망고카</h2>
    <p>
      차량 구매부터 선적까지, 망고카의 실제 거래 과정을 영상으로 확인해 보세요.
    </p>
  </div> */}

        <header className="closing__profile">
          {channelLogoSrc && (
            <img className="closing__avatar" src={channelLogoSrc} alt="" />
          )}

          <div className="closing__identity">
            <h2 id="closing-title">망고카</h2>
            <p>@MangoCar</p>
          </div>

          {channelUrl && (
            <a
              className="closing__subscribe"
              href={`${channelUrl}?sub_confirmation=1`}
              target="_blank"
              rel="noopener noreferrer"
            >
              구독하기 <span aria-hidden="true">↗</span>
            </a>
          )}
        </header>

        <nav className="closing__nav" aria-label="망고카 채널 메뉴">
          <a className="closing__nav-current" href={`${channelUrl}/videos`}>
            동영상
          </a>
          <a href={`${channelUrl}/shorts`}>Shorts</a>
          <a href={`${channelUrl}/playlists`}>재생목록</a>
          <a href={`${channelUrl}/posts`}>게시물</a>
        </nav>

        <div id="closing-featured" className="closing__featured">
          <div className="closing__featured-header">
            <div className="closing__copy">
              <h3>영상으로 만나는 망고카</h3>
              <p>
                차량 구매부터 선적까지, 망고카의 실제 거래 과정을 영상으로
                확인해 보세요.
              </p>
            </div>
          </div>
          <div className="closing__media">
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              controls={showControls}
              playsInline
              preload="none"
              tabIndex={-1}
              aria-label="망고카 차량 구매 및 선적 과정 소개 영상"
              onPlay={() => setShowControls(true)}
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

            {!showControls && (
              <button
                className="closing__play"
                type="button"
                aria-label="망고카 소개 영상 재생"
                onClick={handlePlay}
              >
                <span aria-hidden="true">▶</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </StyledClosingSection>
  );
}
