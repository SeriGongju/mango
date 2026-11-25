import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "./VideoSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function VideoSection({
  src,
  poster,
  leftText,
  rightText,
  endText,
}) {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const video = videoRef.current;
    const copy = section.querySelector(".video-section__copy");
    const slot = section.querySelector(".video-section__slot");
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 768px) and (min-height: 500px) and (prefers-reduced-motion: no-preference)",
      () => {
        let shouldPlay = false;
        video.controls = false;

        const slotPosition = {
          x: () => {
            const area = section.getBoundingClientRect();
            const target = slot.getBoundingClientRect();
            return (
              target.left + target.width / 2 - (area.left + area.width / 2)
            );
          },
          y: () => {
            const area = section.getBoundingClientRect();
            const target = slot.getBoundingClientRect();
            return (
              target.top + target.height / 2 - (area.top + area.height / 2)
            );
          },
          scaleX: () => slot.offsetWidth / section.clientWidth,
          scaleY: () => slot.offsetHeight / section.clientHeight,
        };

        function syncPlayback({ progress, isActive }) {
          const next = isActive && progress >= 0.12 && progress < 0.94;
          if (next === shouldPlay) return;

          shouldPlay = next;

          if (next) {
            video.play().catch(() => {
              if (shouldPlay) video.controls = true;
            });
          } else {
            video.pause();
          }
        }

        gsap
          .timeline({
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
          })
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
          .to(
            copy,
            {
              autoAlpha: 0,
              duration: 0.14,
              ease: "none",
            },
            0.14,
          )
          .to(
            frame,
            {
              ...slotPosition,
              duration: 0.23,
              ease: "power2.inOut",
            },
            0.71,
          )
          .to(
            copy,
            {
              autoAlpha: 1,
              duration: 0.12,
              ease: "none",
            },
            0.82,
          )
          .to({}, { duration: 0.06 });

        return () => {
          shouldPlay = false;
          video.pause();
          video.controls = true;
        };
      },
    );

    return () => media.revert();
  }, [src, leftText, rightText, endText]);

  return (
    <section ref={sectionRef} className="video-section">
      <div className="video-section__copy">
        <p className="video-section__label">MANGOCAR</p>

        <h1 className="video-section__headline">
          <span>{leftText}</span>

          <span className="video-section__headline-row">
            <span>{rightText}</span>
            <span className="video-section__slot" aria-hidden="true" />
            <span>{endText}</span>
          </span>
        </h1>
      </div>

      <div ref={frameRef} className="video-section__frame">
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
    </section>
  );
}
