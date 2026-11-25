import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "./StorySection.css";

gsap.registerPlugin(ScrollTrigger);

const sources = [
  {
    label: "AUCTION",
    title: "경매 정보",
    detail: "출품 일정과 차량별 경매 조건",
  },
  {
    label: "INSPECTION",
    title: "차량 진단",
    detail: "외관·실내·주요 부품의 점검 결과",
  },
  {
    label: "SHIPPING",
    title: "수출 진행",
    detail: "구매 이후 선적까지의 진행 상태",
  },
];

export default function StorySection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = gsap.utils.toArray(".story-source", section);
        const web = section.querySelector(".story-web");
        const body = section.querySelector(".story-web__body");
        const ring = section.querySelector(".story-ring");
        const panel = section.querySelector(".story-panel");

        gsap.set(cards, { y: 26, scale: 0.78, autoAlpha: 0 });
        gsap.set(web, {
          y: () => panel.offsetHeight + 80,
          scale: 0.9,
          autoAlpha: 0,
        });
        gsap.set(ring, { scale: 0.7, opacity: 0 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 45%",
              toggleActions: "play none none reverse",
            },
          })
          .to(cards, {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.42,
            stagger: 0.12,
            ease: "back.out(1.8)",
          });

        const stack = panel.querySelector(".story-stack");
        const cardBodies = gsap.utils.toArray(".story-source__body", stack);
        const getStackHeight = () => stack.offsetHeight;
        const pushDuration = 0.54;

        const scrollTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        scrollTimeline
          .fromTo(
            web,
            {
              y: () => getStackHeight() + 200,
              scale: 1,
              autoAlpha: 0,
            },
            {
              y: getStackHeight,
              scale: 1,
              autoAlpha: 1,
              duration: 0.22,
              ease: "power2.in",
              immediateRender: false,
            },
            0.1,
          )
          .addLabel("contact")
          .to(
            web,
            {
              y: () => getStackHeight() * 0.42,
              duration: pushDuration,
              ease: "power1.out",
            },
            "contact",
          )
          .to(
            stack,
            {
              y: () => -getStackHeight() * 0.58,
              duration: pushDuration,
              ease: "power1.out",
            },
            "contact",
          )

          .to(
            cardBodies,
            {
              x: (index) => [-90, 72, -58][index],
              y: () => -Math.max(140, section.clientHeight * 0.26),
              rotation: (index) => [-14, 11, -9][index],
              autoAlpha: 0,
              duration: 0.16,
              stagger: { each: 0.16, from: "start" },
              ease: "power2.out",
            },
            "contact+=0.06",
          )

          .to(web, {
            y: 0,
            duration: 0.19,
            ease: "power2.out",
          })
          .addLabel("landing")
          .set(body, { transformOrigin: "50% 100%" }, "landing")
          .to(
            body,
            {
              y: 8,
              rotation: -3,
              scaleX: 1.025,
              scaleY: 0.95,
              duration: 0.045,
              ease: "power2.in",
            },
            "landing",
          )
          .to(
            body,
            {
              y: -9,
              rotation: 2,
              scaleX: 1,
              scaleY: 1.015,
              duration: 0.075,
              ease: "power2.out",
            },
            "landing+=0.045",
          )

          .to(
            body,
            {
              y: 3,
              rotation: -0.8,
              scaleY: 0.985,
              duration: 0.065,
              ease: "power1.in",
            },
            "landing+=0.12",
          )

          .to(
            body,
            {
              y: 0,
              rotation: 0,
              scaleY: 1,
              duration: 0.1,
              ease: "power2.out",
            },
            "landing+=0.185",
          )
          .fromTo(
            ring,
            {
              scale: 0.95,
              opacity: 0.6,
            },
            {
              scale: 1.12,
              opacity: 0,
              duration: 0.25,
              immediateRender: false,
            },
            "landing",
          )
          .to({}, { duration: 0.25 });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="story-section">
      <div className="story-inner">
        <header className="story-copy">
          <h2>
            차량 정보부터 선적까지,
            <br />
            <em>한곳에서 확인하세요.</em>
          </h2>
          <p>경매 확인, 차량 진단, 수출 진행에 필요한 정보를 모았습니다.</p>
        </header>

        <div className="story-panel">
          <div className="story-stack">
            {sources.map(({ label, title, detail }) => (
              <article className="story-source" key={label}>
                <div className="story-source__body">
                  <span>{label}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>

          <article className="story-web">
            <div className="story-ring" aria-hidden="true" />
            <div className="story-web__body">
              <div>
                <h3>망고카</h3>
                <p>차량을 고르는 순간부터 선적까지</p>
              </div>
              <span aria-hidden="true">WEB</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
