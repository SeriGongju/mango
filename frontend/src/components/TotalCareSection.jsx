import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import "./TotalCareSection.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "차량 진단",
    description:
      "진단 전문가가 35가지 주요 항목을 검사하고 진단 리포트를 제공합니다.",
    note: "승용차, 승합차, SUV 차종 진단 가능",
    image: "inspection.jpg",
  },
  {
    title: "스튜디오 촬영",
    description:
      "외부 세차 등 상품화와 사진 촬영으로 차량 상태를 정확하게 전달합니다.",
    note: "상품화는 별도 요청 시 진행하며 비용이 발생합니다.",
    image: "studio.jpg",
  },
  {
    title: "야드 보관",
    description: "인천항 내 실내 야드에 차량을 보관해 손상을 최소화합니다.",
    note: "별도 보관 비용이 발생합니다.",
    image: "storage.jpg",
  },
];

export default function TotalCareSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = gsap.utils.toArray(".total-care__card", section);

        gsap.set(cards.slice(1), {
          autoAlpha: 0,
          y: 64,
          rotation: 5,
          scale: 0.94,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=240%",
            pin: true,
            scrub: 0.65,
          },
        });

        timeline.to({}, { duration: 0.65 });

        cards.slice(1).forEach((card, index) => {
          const swap = `swap-${index}`;

          timeline
            .addLabel(swap)
            .to(
              cards[index],
              {
                x: -28,
                y: -36,
                rotation: -5,
                scale: 0.97,
                autoAlpha: 0,
                duration: 0.65,
                ease: "sine.inOut",
              },
              swap,
            )
            .to(
              card,
              {
                y: 0,
                rotation: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.75,
                ease: "sine.inOut",
              },
              `${swap}+=0.08`,
            )
            .to({}, { duration: 0.72 });
        });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="total-care">
      <div className="total-care__inner">
        <header className="total-care__copy">
          <p className="total-care__label">Mango Total Care Service</p>
          <h2>차량 진단부터 촬영, 보관까지</h2>
          <p className="total-care__description">
            차량 진단부터 사진 촬영, 야드 보관까지 제공하는 종합 차량 관리
            서비스입니다.
          </p>
          <p className="total-care__note">
            별도 요청 시 전체 서비스를 진행합니다.
          </p>
        </header>

        <div className="total-care__cards">
          {services.map(({ title, description, note, image }) => (
            <article className="total-care__card" key={title}>
              <img
                src={`${import.meta.env.BASE_URL}total-care/${image}`}
                alt=""
              />
              <div className="total-care__card-copy">
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="total-care__note">{note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
