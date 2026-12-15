import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger.js";
import { StyledSellerServiceSection } from "./SellerServiceSection.styles.js";

gsap.registerPlugin(ScrollTrigger);

const cardImages = import.meta.glob("../assets/seller-service/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

const steps = [
  { text: "50억 원", subtext: "설립 자본금", image: "capital.svg" },
  { text: "50개국 +", subtext: "수출 국가", image: "export-markets.svg" },
  { text: "13,000대 +", subtext: "누적 판매 차량", image: "vehicles.svg" },
  { text: "1200억원 +", subtext: "2026 매출", image: "revenue.svg" },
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

export default function SellerServiceSection({ scrollControl }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const control = scrollControl?.current;
    const media = gsap.matchMedia();
    media.add(
      "(width < 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        const header = section.querySelector(".seller-service__header");
        const copy = section.querySelector(".seller-service__copy");
        const highlight = header.querySelector(".seller-service__highlight");
        const cards = Array.from(
          section.querySelectorAll(".seller-service__step"),
        );
        const line = section.querySelector(".seller-service__line-fill");

        section.classList.add("seller-service--touch-motion");

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            end: "bottom 72%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        function rise(element, duration = 0.45) {
          timeline.from(element, {
            autoAlpha: 0,
            y: 24,
            duration,
            immediateRender: true,
          });
        }

        function typeCharacters(characters) {
          timeline.from(characters, {
            autoAlpha: 0,
            y: 8,
            duration: 0.12,
            stagger: 0.045,
            immediateRender: true,
          });
        }

        rise(header.querySelector(".seller-service__eyebrow"), 0.3);
        rise(header.querySelector("h2"), 0.65);

        timeline.from(highlight, {
          scaleX: 0,
          duration: 0.55,
          immediateRender: true,
        });

        rise(header.querySelector("h2 + p"));
        rise(copy.querySelector(".seller-service__eyebrow"), 0.3);
        rise(copy.querySelector("h3"));
        rise(copy.querySelector("h3 + p"));

        gsap.set(line, { scaleY: 0 });

        cards.forEach((card, index) => {
          const label = card.querySelector(".seller-service__step-label");
          const value = label.firstElementChild;
          const subtext = label.querySelector(".seller-service__step-subtext");

          timeline.addLabel(`mobile-step-${index}`);

          if (index > 0) {
            timeline.to(
              line,
              {
                scaleY: index / (cards.length - 1),
                duration: 0.28,
              },
              `mobile-step-${index}`,
            );

            timeline.to(
              cards[index - 1],
              { "--step-focus": 0, duration: 0.28 },
              `mobile-step-${index}`,
            );
          }

          timeline.to(
            card,
            { "--step-active": 1, "--step-focus": 1, duration: 0.28 },
            `mobile-step-${index}`,
          );

          typeCharacters(value.querySelectorAll(".seller-service__char"));

          if (subtext) {
            typeCharacters(subtext.querySelectorAll(".seller-service__char"));
          }
        });

        return () => {
          section.classList.remove("seller-service--touch-motion");
        };
      },
    );

    media.add(
      "(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)",
      () => {
        const inner = section.querySelector(".seller-service__inner");
        const headerHeight = () =>
          document.querySelector(".site-header")?.getBoundingClientRect()
            .height ?? 0;

        section.classList.add("seller-service--stepped", "seller-service--deck");
        section.style.setProperty("--seller-header-height", `${headerHeight()}px`);

        if (
          inner.getBoundingClientRect().height + 64 >
          window.innerHeight - headerHeight()
        ) {
          section.classList.remove("seller-service--stepped", "seller-service--deck");
          section.style.removeProperty("--seller-header-height");
          return;
        }

        const track = section.querySelector(".seller-service__steps");
        const stepElements = Array.from(
          track.querySelectorAll(".seller-service__step"),
        );
        const stepDistance = () =>
          Math.max(220, Math.round((window.innerHeight - headerHeight()) * 0.5));
        let activeStep = -1;
        let moving = false;
        let transition;
        let lastWheelTime = -Infinity;
        let gestureHandled = false;
        let gestureDelta = 0;

        gsap.set(stepElements, { "--step-focus": 0 });
        gsap.set(stepElements[0], { "--step-focus": 1 });

        const timeline = gsap.timeline({ paused: true });
        timeline.addLabel("step-0", 0);

        stepElements.slice(1).forEach((step, index) => {
          timeline.to(track, {
            "--seller-slide": index + 1,
            duration: 1,
            ease: "none",
          }, index);
          timeline.to(stepElements[index], {
            "--step-focus": 0,
            duration: 1,
            ease: "none",
          }, index);
          timeline.to(step, {
            "--step-focus": 1,
            duration: 1,
            ease: "none",
          }, index);
          timeline.addLabel(`step-${index + 1}`, index + 1);
        });

        function showStep(index, immediate = false) {
          if (index === activeStep && !immediate) return;

          activeStep = index;
          stepElements.forEach((step, stepIndex) => {
            if (stepIndex === index) step.setAttribute("aria-current", "step");
            else step.removeAttribute("aria-current");
          });

          transition?.kill();
          if (immediate) timeline.seek(`step-${index}`).pause();
          else
            transition = timeline.tweenTo(`step-${index}`, {
              duration: 0.8,
              ease: "power2.out",
            });
        }

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: () => `top ${headerHeight()}px`,
          end: () => `+=${stepDistance() * stepElements.length}`,
          pin: true,
          onEnter: () => {
            lastWheelTime = performance.now();
            gestureHandled = true;
          },
          onEnterBack: () => {
            lastWheelTime = performance.now();
            gestureHandled = true;
          },
          onUpdate: (self) => {
            if (!moving) {
              showStep(
                gsap.utils.clamp(
                  0,
                  stepElements.length - 1,
                  Math.round((self.scroll() - self.start) / stepDistance()),
                ),
              );
            }
          },
          onRefresh: () => {
            section.style.setProperty(
              "--seller-header-height",
              `${headerHeight()}px`,
            );
          },
        });

        showStep(
          gsap.utils.clamp(
            0,
            stepElements.length - 1,
            Math.round((trigger.scroll() - trigger.start) / stepDistance()),
          ),
          true,
        );

        function isInside() {
          return (
            window.scrollY >= trigger.start - 2 &&
            window.scrollY <= trigger.end + 2
          );
        }

        function goToStep(direction) {
          const scroll = control?.instance;
          if (!scroll || moving) return;

          const next = activeStep + direction;
          const target =
            next < 0
              ? trigger.start - 96
              : next >= stepElements.length
                ? trigger.end + 96
                : trigger.start + next * stepDistance() + 1;

          moving = true;
          if (next >= 0 && next < stepElements.length) showStep(next);
          scroll.scrollTo(target, {
            duration: 0.95,
            easing: (t) => 1 - (1 - t) ** 3,
            lock: true,
            onComplete: () => {
              if (next >= 0 && next < stepElements.length) showStep(next, true);
              moving = false;
            },
          });
        }

        function handlesInput(event, keyboard = true) {
          const selector = keyboard
            ? 'input, textarea, select, button, a, [contenteditable="true"], [data-lenis-prevent]'
            : 'input, textarea, select, [contenteditable="true"], [data-lenis-prevent]';
          return (
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey &&
            !(event.target instanceof Element && event.target.closest(selector))
          );
        }

        function onWheel({ deltaX, deltaY, event }) {
          if (
            !isInside() ||
            !handlesInput(event, false) ||
            event.shiftKey ||
            Math.abs(deltaX) > Math.abs(deltaY)
          )
            return;

          event.preventDefault();
          const now = performance.now();
          if (now - lastWheelTime > 180) {
            gestureHandled = false;
            gestureDelta = 0;
          }
          lastWheelTime = now;

          if (!moving && !gestureHandled) {
            gestureDelta += deltaY;
            if (Math.abs(gestureDelta) >= 18) {
              gestureHandled = true;
              goToStep(Math.sign(gestureDelta));
            }
          }
          return false;
        }

        function onKeyDown(event) {
          if (!isInside() || !handlesInput(event) || event.defaultPrevented)
            return;
          const direction = ["ArrowDown", "PageDown", " "].includes(event.key)
            ? event.shiftKey
              ? -1
              : 1
            : ["ArrowUp", "PageUp"].includes(event.key)
              ? -1
              : 0;
          if (!direction) return;
          event.preventDefault();
          goToStep(direction);
        }

        if (control?.instance) {
          control.onWheel = onWheel;
          window.addEventListener("keydown", onKeyDown);
        }

        return () => {
          transition?.kill();
          window.removeEventListener("keydown", onKeyDown);
          if (control?.onWheel === onWheel) control.onWheel = null;
          if (moving) {
            control?.instance?.stop();
            control?.instance?.start();
          }
          stepElements.forEach((step) => step.removeAttribute("aria-current"));
          section.classList.remove("seller-service--stepped", "seller-service--deck");
          section.style.removeProperty("--seller-header-height");
        };
      },
    );

    return () => media.revert();
  }, [scrollControl]);

  return (
    <StyledSellerServiceSection ref={sectionRef} className="seller-service">
      <div className="seller-service__inner layout-inner">
        <header className="seller-service__header">
          <p className="seller-service__eyebrow">ABOUT US</p>
          <h2>
            한국과 세계를 연결하는
            <br />
            <span className="seller-service__emphasis">
              <span className="seller-service__highlight" aria-hidden="true" />
              <span>글로벌 수출 플랫폼 망고카</span>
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
              <br />
              성과를 확인해 보세요.
            </p>
          </div>

       <div className="seller-service__viewport">
  <ol className="seller-service__steps" aria-label="망고카 주요 실적">
    {steps.map(({ text, subtext, image }) => (
      <li className="seller-service__step" key={text}>
        <span className="seller-service__step-label">
          <span>
            <StepText text={text} />
          </span>

          <span className="seller-service__step-subtext">
            <StepText text={subtext} />
          </span>
        </span>

        <img
          className="seller-service__card-image"
          src={`${import.meta.env.BASE_URL}seller-service/${image}`}
          alt=""
          decoding="async"
          onError={({ currentTarget }) => {
            currentTarget.style.display = "none";
          }}
        />
      </li>
    ))}

    <li className="seller-service__line" aria-hidden="true">
      <span className="seller-service__line-fill" />
    </li>
  </ol>
</div>
        </div>
      </div>
    </StyledSellerServiceSection>
  );
}
