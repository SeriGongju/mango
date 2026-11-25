import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "./BuyerServiceSection.css";

gsap.registerPlugin(ScrollTrigger);

const buyerSteps = [
  "차량 상태 확인",
  "인보이스 수령 및 구매 확정",
  "대금 송금 및 B/L 수령",
  "차량 수령",
];

export default function BuyerServiceSection() {
  const sectionRef = useRef(null);
  const stepsRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const list = stepsRef.current;
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 768px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)",
      () => {
        const steps = Array.from(list.children);
        const playhead = { step: 0 };
        const clamp = gsap.utils.clamp(0, 1);

        function renderSteps() {
          steps.forEach((step, index) => {
            const distance = index - playhead.step;
            const emphasis = clamp(1 - Math.abs(distance));

            step.style.setProperty("--step-offset", `${distance * 100}%`);
            step.style.setProperty(
              "--step-opacity",
              distance < 0 ? emphasis : 0.18 + emphasis * 0.82,
            );
            step.style.setProperty("--step-emphasis", emphasis);
          });
        }

        renderSteps();

        const timeline = gsap.timeline({
          onUpdate: renderSteps,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=180%",
            pin: true,
            scrub: 0.35,
          },
        });

        for (let index = 1; index < steps.length; index += 1) {
          timeline.to(
            playhead,
            {
              step: index,
              duration: 0.35,
              ease: "power2.inOut",
            },
            index - 0.35,
          );
        }

        timeline.to({}, { duration: 0.55 });

        return () => {
          steps.forEach((step) => {
            step.style.removeProperty("--step-offset");
            step.style.removeProperty("--step-opacity");
            step.style.removeProperty("--step-emphasis");
          });
        };
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="buyer-service">
      <div className="buyer-service__inner">
        <header className="buyer-service__header">
          <p className="buyer-service__label">For Buyer</p>
          <h2>
            빠르고 안전한
            <br />
            <em>선적 및 운송 서비스 제공</em>
          </h2>
          <p className="buyer-service__description">
            차량의 현재 상태를 고화질 사진, 영상, 진단 리포트 등을 통해 투명하게
            공개하고, 국내 해운사와의 업무 협약을 통해 빠르고 안전하게
            배송합니다.
          </p>
        </header>

        <ol
          ref={stepsRef}
          className="buyer-service__steps"
          aria-label="구매자 거래 및 배송 절차"
        >
          {buyerSteps.map((step, index) => (
            <li className="buyer-service__step" key={step}>
              <span className="buyer-service__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
