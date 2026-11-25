import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "./SellerServiceSection.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  "차량 등록",
  "인보이스 및 패킹리스트 수령",
  "수출 면허 발급 및 전달",
  "대금 수령",
];

export default function SellerServiceSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add(
      "(min-height: 720px) and (prefers-reduced-motion: no-preference)",
      () => {
        const steps = gsap.utils.toArray(".seller-service__step", section);
        const line = section.querySelector(".seller-service__line-fill");
        const highlight = section.querySelector(".seller-service__highlight");

        gsap.set(steps, { "--step-active": 0 });
        gsap.set([line, highlight], { scaleY: 0 });
        gsap.set(highlight, { scaleY: 1, scaleX: 0 });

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

        steps.forEach((step, index) => {
          const arrival = 0.28 + index * 0.24;

          if (index > 0) {
            timeline.to(
              line,
              {
                scaleY: index / (steps.length - 1),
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
        });

        timeline.to({}, { duration: 0.22 });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="seller-service">
      <div className="seller-service__inner">
        <header className="seller-service__header">
          <p className="seller-service__eyebrow">Service</p>
          <h2>
            매물 등록부터 선적 및 배송까지
            <br />
            셀러와 바이어를 위한{" "}
            <span className="seller-service__emphasis">
              <span className="seller-service__highlight" aria-hidden="true" />
              <span>쉽고 안전한 거래</span>
            </span>
          </h2>
        </header>

        <div className="seller-service__content">
          <div className="seller-service__copy">
            <p className="seller-service__eyebrow">For Seller</p>
            <h3>
              안전하고 편리한
              <br />
              온라인 거래 환경 제공
            </h3>
            <p>
              가입비와 연회비 없이 차량을 판매할 수 있습니다. 전담 스태프가 해외
              바이어 문의를 맡고, 판매 대금은 100% 사전 송금으로 수령합니다.
            </p>
          </div>

          <ol className="seller-service__steps" aria-label="판매자 거래 절차">
            {steps.map((step) => (
              <li className="seller-service__step" key={step}>
                {step}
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
