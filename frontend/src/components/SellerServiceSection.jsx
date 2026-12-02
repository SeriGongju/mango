import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "./SellerServiceSection.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { text: "50억 원", subtext: "누적 거래액" },
  { text: "00 +", subtext: "수출 국가" },
  { text: "0,000 +", subtext: "누적 판매 차량" },
  { text: "대금 수령", subtext: "누적 매출" },
];

function StepText({ text }) {
  return (
    <>
      <span className="seller-service__sr-only">{text}</span>

      <span aria-hidden="true">
        {Array.from(text, (character, index) => (
          <span className="seller-service__char" key={index}>
            {character === " " ? "\u00A0" : character}
          </span>
        ))}
      </span>
    </>
  );
}

export default function SellerServiceSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add(
      "(min-height: 720px) and (prefers-reduced-motion: no-preference)",
      () => {
        const stepElements = gsap.utils.toArray(
          ".seller-service__step",
          section,
        );
        const characters = section.querySelectorAll(".seller-service__char");
        const line = section.querySelector(".seller-service__line-fill");
        const highlight = section.querySelector(".seller-service__highlight");

        gsap.set(stepElements, { "--step-active": 0 });
        gsap.set(characters, { opacity: 0 });
        gsap.set(line, { scaleY: 0 });
        gsap.set(highlight, { scaleX: 0, scaleY: 1 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=100%",
            pin: true,
            scrub: 0.25,
          },
        });

        timeline.to(highlight, {
          scaleX: 1,
          duration: 0.24,
          ease: "power2.out",
        });

        stepElements.forEach((step, index) => {
          const arrival = 0.28 + index * 0.24;
          const stepCharacters = step.querySelectorAll(".seller-service__char");

          if (index > 0) {
            timeline.to(
              line,
              {
                scaleY: index / (stepElements.length - 1),
                duration: 0.18,
                ease: "none",
              },
              arrival - 0.18,
            );
          }

          timeline.to(
            step,
            {
              "--step-active": 1,
              duration: 0.16,
              ease: "power2.out",
            },
            arrival,
          );

          timeline.set(
            stepCharacters,
            {
              opacity: 1,
              duration: 0.01,
              ease: "none",
              stagger: { amount: 0.18 },
              immediateRender: false,
            },
            arrival,
          );
        });

        timeline.to({}, { duration: 0.22 });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="seller-service">
      <div className="seller-service__inner layout-inner">
        <header className="seller-service__header">
          <p className="seller-service__eyebrow">ABOUT US</p>
          <h2>
            한국과 세계를 연결하는
            <br />
            <span className="seller-service__emphasis">
              <span className="seller-service__highlight" aria-hidden="true" />
              <span>글로벌 수출 플랫폼</span>
            </span>
          </h2>
          <p>
            망고카는 국내 차량 판매자와 해외 구매자를 연결하는 글로벌 중고차
            수출 플랫폼입니다.
            <br />
            차량 거래부터 자체 진단평가, 거래대금 관리, 글로벌 운송까지 중고차
            수출 전 과정을 지원합니다.
          </p>
        </header>

        <div className="seller-service__content">
          <div className="seller-service__copy">
            <p className="seller-service__eyebrow">GLOBAL REACH</p>
            <h3>한국 중고차가 닿은 세계의 시장</h3>
            <p>
              수출 국가와 누적 판매 실적을 통해 망고카가 해외 시장에서 쌓아 온
              성과를 확인해 보세요.
            </p>
          </div>

          <ol className="seller-service__steps" aria-label="판매자 거래 절차">
            {steps.map(({ text, subtext }) => (
              <li className="seller-service__step" key={text}>
                <span className="seller-service__step-label">
                  <span>
                    <StepText text={text} />
                  </span>

                  {subtext && (
                    <span className="seller-service__step-subtext">
                      <StepText text={subtext} />
                    </span>
                  )}
                </span>
              </li>
            ))}

            <li className="seller-service__line" aria-hidden="true">
              <span className="seller-service__line-fill" />
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
