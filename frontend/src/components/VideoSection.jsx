import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import { StyledVideoSection } from "./VideoSection";

gsap.registerPlugin(ScrollTrigger);

const desktopMotionQuery =
  "(min-width: 768px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)";

export default function VideoSection({
  src,
  poster,
  leftText,
  rightText,
  endText,
}) {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const slotRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const slot = slotRef.current;
    const frame = frameRef.current;
    const video = videoRef.current;
    const media = gsap.matchMedia();

    media.add(desktopMotionQuery, () => {
      let shouldPlay = false;
      video.controls = false;

      const slotPosition = {
        x: () => {
          const sectionRect = section.getBoundingClientRect();
          const slotRect = slot.getBoundingClientRect();
          const sectionCenter = sectionRect.left + sectionRect.width / 2;
          const slotCenter = slotRect.left + slotRect.width / 2;

          return slotCenter - sectionCenter;
        },
        y: () => {
          const sectionRect = section.getBoundingClientRect();
          const slotRect = slot.getBoundingClientRect();
          const sectionCenter = sectionRect.top + sectionRect.height / 2;
          const slotCenter = slotRect.top + slotRect.height / 2;

          return slotCenter - sectionCenter;
        },
        scaleX: () => slot.offsetWidth / section.clientWidth,
        scaleY: () => slot.offsetHeight / section.clientHeight,
      };

      function syncPlayback({ progress, isActive }) {
        const nextShouldPlay = isActive && progress >= 0.12 && progress < 0.94;

        if (nextShouldPlay === shouldPlay) return;
        shouldPlay = nextShouldPlay;

        if (shouldPlay) {
          video.play().catch(() => {
            if (shouldPlay) video.controls = true;
          });
        } else {
          video.pause();
        }
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=170%",
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: syncPlayback,
          onLeave: syncPlayback,
          onLeaveBack: syncPlayback,
        },
      });

      timeline
        .fromTo(
          frame,
          { ...slotPosition, borderRadius: 0 },
          {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            duration: 0.3,
            ease: "power2.inOut",
            immediateRender: true,
          },
          0.12,
        )
        .to(copy, { autoAlpha: 0, duration: 0.14, ease: "none" }, 0.14)
        .to(
          frame,
          {
            ...slotPosition,
            duration: 0.23,
            ease: "power2.inOut",
          },
          0.71,
        )
        .to(copy, { autoAlpha: 1, duration: 0.12, ease: "none" }, 0.82)
        .to({}, { duration: 0.06 });

      return () => {
        shouldPlay = false;
        video.pause();
        video.controls = true;
      };
    });

    return () => media.revert();
  }, [src, leftText, rightText, endText]);

  return (
    <StyledVideoSection ref={sectionRef} className="video-section">
      <div ref={copyRef} className="video-section__copy layout-inner">
        <p className="video-section__label">MANGOCAR 소개</p>

        <h1 className="video-section__headline">
          <span>{leftText}</span>

          <span className="video-section__headline-row">
            <span>{rightText}</span>
            <span
              ref={slotRef}
              className="video-section__slot"
              aria-hidden="true"
            />
            <span>{endText}</span>
          </span>
        </h1>
      </div>

      <div ref={frameRef} className="video-section__frame layout-inner">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label="망고카 차량 수출 소개 영상"
        />
      </div>
    </StyledVideoSection>
  );
}
