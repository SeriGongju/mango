import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import { StyledTotalCareSection } from "./TotalCareSection.styles.js";
import { Button } from "./Button.jsx";

gsap.registerPlugin(ScrollTrigger);

const motionQuery =
  "(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)";

const services = [
  {
    title: "풍부한 차량 매물, 원하는 차량을 한곳에서",
    description:
      "망고카 자체 보유 재고와 국내 셀러 및 주요 경매장 네트워크를 기반으로 다양한 차종, 연식, 가격대의 차량을 제공합니다.",
    image: "inspection.jpg",
  },
  {
    title: "자체 진단 시스템 MIT, 투명한 차량 정보",
    description:
      "전문 인력과 자체 진단 기술을 통해 차량의 현재 상태를 확인할 수 있습니다.",
    detailsLabel: "자세히 보기",
    detailsHref: "/ko/mit-info",
    image: "MIT.jpg",
  },
  {
    title: "망고페이, 빠른 정산과 안정적인 자금 회전",
    description:
      "망고카가 해외 바이어의 결제 전 차량 대금을 선지급하여 셀러의 자금 부담을 줄이고, 원활한 재고 회전과 안정적인 판매 환경을 제공합니다.",
    image: "mangopay.png",
  },
  {
    title: "차별화된 해운·물류 인프라, 안정적인 글로벌 운송",
    description:
      "Ro-Ro 및 컨테이너 운송과 차량 보관·선적 관리 인프라를 기반으로 전 세계 다양한 국가로 안정적인 차량 운송을 지원합니다.",
    image: "storage.png",
  },
];

export default function TotalCareSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add(motionQuery, () => {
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
          start: () => {
            const headerHeight = getComputedStyle(section)
              .getPropertyValue("--total-care-header-height")
              .trim();

            return `top ${headerHeight || "144px"}`;
          },
          end: "+=240%",
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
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
    });
    media.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const label = section.querySelector(".total-care__label");
        const title = section.querySelector(".total-care__copy h2");
        const description = section.querySelector(".total-care__description");
        const cards = gsap.utils.toArray(".total-care__card", section);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              end: "bottom 78%",
              scrub: true,
            },
          })
          .from(label, { autoAlpha: 0, y: 16, duration: 0.25 })
          .from(title, { autoAlpha: 0, y: 24, duration: 0.35 })
          .from(description, { autoAlpha: 0, y: 24, duration: 0.4 })
          .from(cards, {
            autoAlpha: 0,
            y: 32,
            duration: 0.65,
            stagger: 0.65,
            ease: "power2.out",
          });
      },
    );
    return () => media.revert();
  }, []);

  return (
    <StyledTotalCareSection ref={sectionRef} className="total-care">
      <div className="total-care__inner layout-inner">
        <header className="total-care__copy">
          <p className="total-care__label">WHY MANGOCAR</p>
          <h2>왜 망고카인가요?</h2>
          <p className="total-care__description">
            차량 확보부터 진단, 결제, 운송까지 중고차 수출의 모든 과정에
            망고카가 함께합니다.
          </p>
        </header>

        <div className="total-care__cards">
          {services.map(
            ({
              title,
              description,
              note,
              detailsLabel,
              detailsHref,
              image,
            }) => (
              <article className="total-care__card" key={title}>
                <img
                  src={`${import.meta.env.BASE_URL}total-care/${image}`}
                  alt=""
                />

                <div className="total-care__card-copy">
                  <h3>{title}</h3>
                  <p className="total-care__card-description">{description}</p>
                  {note && <p className="total-care__note">{note}</p>}
                  {detailsLabel && detailsHref && (
                    <Button
                      className="total-care__details"
                      variant="text"
                      tone="secondary"
                      size="medium"
                      href={detailsHref}
                      showTrailingIcon
                    >
                      {detailsLabel}
                    </Button>
                  )}
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </StyledTotalCareSection>
  );
}
