import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import { StyledBuyerServiceSection } from "./BuyerServiceSection";

gsap.registerPlugin(ScrollTrigger);

const buyerSteps = [
  {
    title: "Mangoworldcar",
    description: "국내 판매자와 해외 구매자 연결",
  },
  {
    title: "Mangocar Prime",
    description: "국내 자동차 경매 및 구매 대행",
  },
  {
    title: "M.I.T",
    description: "국내 자동차 경매 및 구매 대행",
  },
  {
    title: "Mango Pay",
    description: "글로벌 거래 결제 및 대금 관리",
  },
  {
    title: "Shipping",
    description: "국내 차량 운송 및 해외 선적 지원",
  },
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
    <StyledBuyerServiceSection ref={sectionRef} className="buyer-service">
      <div className="buyer-service__inner  layout-inner">
        <header className="buyer-service__header">
          <p className="buyer-service__label">For Buyer</p>
          <h2>
            망고카의 &nbsp;
            <em>사업영역</em>
          </h2>
          <p className="buyer-service__description">
            차량 구매부터 진단, 결제, 운송까지 통합 수출 역량을 제공합니다.
          </p>
        </header>

        <ol
          ref={stepsRef}
          className="buyer-service__steps"
          aria-label="구매자 거래 및 배송 절차"
        >
          {buyerSteps.map(({ title, description }, index) => (
            <li className="buyer-service__step" key={title}>
              <span className="buyer-service__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="buyer-service__step-content">
                <span className="buyer-service__step-title">{title}</span>
                <p className="buyer-service__step-description">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </StyledBuyerServiceSection>
  );
}
