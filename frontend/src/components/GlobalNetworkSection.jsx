import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import { StyledGlobalNetworkSection } from "./GlobalNetworkSection.styles";

gsap.registerPlugin(ScrollTrigger);

const locations = [
  {
    name: "한국 본사",
    label: "MANGOCAR HEADQUARTERS",
    description: "사업 운영 및 국내외 영업 총괄",
    address: "서울특별시 영등포구 선유로 146, 이앤씨드림타워",
    image: "korea-headquarters.webp",
  },
  {
    name: "컨테이너 쇼링장",
    label: "CIG NETWORKS",
    description: "전문적인 차량 적입 및 고정 작업",
    address: "인천광역시 연수구 인천신항대로 707, CIG NETWORKS",
    image: "container-shoring-yard.png",
  },
  {
    name: "인천항 지사",
    label: "INCHEON BRANCH",
    description: "자체 차량 보관 시설 운영 및 선적 관리",
    address: "인천광역시 제물포구 항동7가 1-36, 인천항 제3부두",
    image: "incheon-port-branch.png",
  },
  {
    name: "인천항 포토존",
    label: "INCHEON PORT PHOTO ZONE",
    description: "자체 전용 포토존 운영 및 중고차 수출업체 촬영 지원",
    address: "인천광역시 제물포구 항동7가 1-36, 인천항 제3부두",
    image: "Incheon-photozon.png",
  },
  {
    name: "송도유원지 포토존",
    label: "SONGDO PHOTO ZONE",
    description: "전용 포토존 운영 및 송도유원지 중고차 수출업체 촬영 지원",
    address: "인천광역시 연수구 능허대로 192",
    image: "songdo-yard.png",
  },
  {
    name: "독일 지사",
    label: "GERMAN BRANCH",
    description: "유럽 시장 영업 및 현지 바이어 지원",
    address:
      "c/o Red Tape Translation UG, Berliner Straße 69, 13189 Berlin, Germany",
    image: "german-branch.png",
  },
];

const motionQuery =
  "(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";

export default function GlobalNetworkSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const media = gsap.matchMedia();

    media.add(motionQuery, () => {
      const scenes = gsap.utils.toArray(".global-network__scene", section);
      const numbers = gsap.utils.toArray(".global-network__number", section);
      const photos = scenes.map((scene) =>
        scene.querySelector(".global-network__photo"),
      );
      const copy = scenes.map((scene) =>
        scene.querySelectorAll(".global-network__scene-copy"),
      );

      const travelX = () => section.clientWidth * 0.24;
      const travelY = () => section.clientHeight * 0.82;

      gsap.set(numbers.slice(1), { autoAlpha: 0 });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: () => {
            const headerHeight = getComputedStyle(section)
              .getPropertyValue("--network-header-height")
              .trim();

            return `top ${headerHeight || "144px"}`;
          },
          end: () =>
            `+=${Math.round(section.clientHeight * (scenes.length + 0.5))}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      scenes.forEach((_, index) => {
        const start = index * 1.45;

        timeline
          .fromTo(
            photos[index],
            {
              x: index === 0 ? 0 : travelX,
              y: travelY,
              autoAlpha: index === 0 ? 1 : 0.6,
            },
            { x: 0, y: 0, autoAlpha: 1, duration: 1 },
            start,
          )
          .fromTo(
            copy[index],
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.38 },
            start + 0.55,
          );

        if (index === 0) return;

        timeline
          .to(
            photos[index - 1],
            {
              x: () => -travelX(),
              y: () => -travelY(),
              autoAlpha: 0.35,
              duration: 1,
            },
            start,
          )
          .set(photos[index - 1], { autoAlpha: 0 }, start + 1)
          .to(
            copy[index - 1],
            { x: -48, y: -32, autoAlpha: 0, duration: 0.42 },
            start,
          )
          .to(
            numbers[index - 1],
            { autoAlpha: 0, duration: 0.15 },
            start + 0.48,
          )
          .to(numbers[index], { autoAlpha: 1, duration: 0.15 }, start + 0.63);
      });

      timeline.to({}, { duration: 0.65 });
    });
    media.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const title = section.querySelector(".global-network__title");
        const scenes = gsap.utils.toArray(".global-network__scene", section);

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            end: "bottom 78%",
            scrub: true,
          },
        });

        timeline
          .from(title, {
            autoAlpha: 0,
            y: 24,
            duration: 0.4,
            ease: "power2.out",
          })
          .from(scenes, {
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
    <StyledGlobalNetworkSection
      ref={sectionRef}
      className="global-network"
      aria-labelledby="global-network-title"
    >
      <div className="global-network__inner layout-inner">
        <h2 id="global-network-title" className="global-network__title">
          망고카 글로벌 운영 거점
        </h2>

        <div className="global-network__scenes">
          {locations.map(
            ({ name, label, description, address, image }, index) => (
              <article className="global-network__scene" key={name}>
                <header className="global-network__scene-copy">
                  <h3>{name}</h3>
                </header>

                <div className="global-network__photo">
                  <img
                    src={`${import.meta.env.BASE_URL}global-network/${image}`}
                    alt=""
                    draggable={false}
                  />
                </div>

                <div className="global-network__scene-copy global-network__details">
                  <p className="global-network__label">{label}</p>
                  <h2>{description}</h2>
                  <p className="global-network__address">{address}</p>
                </div>

                <span className="global-network__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ),
          )}
        </div>
      </div>
    </StyledGlobalNetworkSection>
  );
}
