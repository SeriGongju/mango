import { useId, useRef, type CSSProperties } from 'react';
import mangoVisual from '../../assets/story/mango-buy.png';
import dustMask from '../../assets/story/dust-mask.svg';
import { MANGO_SOURCES, type SourceCard } from './sources';
import type { MangoCardInteractionProps } from './types';
import useCardAnimation from './useCardAnimation';

// React component. No demo header, version switcher or footer.
type Variables = CSSProperties & Record<`--${string}`, string | number>;
type Point = readonly [number, number];

// A stable, irregular triangle mesh: no Math.random(), no hydration mismatch,
// and neighboring triangles share the exact same edge.
const noise = (n: number) => {
  const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

function createShards() {
  const columns = 5;
  const rows = 3;
  const vertices: Point[][] = Array.from({ length: rows + 1 }, (_, row) =>
    Array.from(
      { length: columns + 1 },
      (_, col) =>
        [
          (col * 100) / columns +
            (col > 0 && col < columns ? (noise(row * 17 + col) - 0.5) * 9 : 0),
          (row * 100) / rows + (row > 0 && row < rows ? (noise(row * 31 + col) - 0.5) * 14 : 0),
        ] as const,
    ),
  );
  const triangles: Point[][] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const a = vertices[row][col];
      const b = vertices[row][col + 1];
      const c = vertices[row + 1][col];
      const d = vertices[row + 1][col + 1];
      if ((row + col) % 2) triangles.push([a, b, c], [b, d, c]);
      else triangles.push([a, b, d], [a, d, c]);
    }
  }
  return triangles.map((points, index): Variables => {
    const x = points.reduce((sum, point) => sum + point[0], 0) / 3;
    const y = points.reduce((sum, point) => sum + point[1], 0) / 3;
    return {
      '--shard-clip': `polygon(${points.map((point) => `${point[0]}% ${point[1]}%`).join(', ')})`,
      '--origin-x': `${x}%`,
      '--origin-y': `${y}%`,
      '--shard-x': `${(x - 50) * 3.2 + (noise(index + 50) - 0.5) * 120}px`,
      '--shard-y': `${-60 - noise(index + 60) * 210 + (y - 50) * 1.3}px`,
      '--shard-z': `${(noise(index + 70) - 0.5) * 150}px`,
      '--shard-rx': `${(noise(index + 80) - 0.5) * 120}deg`,
      '--shard-ry': `${(noise(index + 90) - 0.5) * 140}deg`,
      '--shard-rz': `${(noise(index + 100) - 0.5) * 110}deg`,
    };
  });
}

const SHARDS = createShards();

function SourceIcon({ label }: { label: string }) {
  return (
    <svg
      className="mango-cards__card__icon"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        className="mango-cards__card__icon-bg"
        x="4"
        y="4"
        width="56"
        height="56"
        rx="16"
        stroke="none"
      />
      {label === 'AUCTION' ? (
        <>
          <path d="m26 17 17 17M22 21l8-8 17 17-8 8zM32 31 18 45M13 51h29M16 46h23v5" />
        </>
      ) : label === 'INSPECTION' ? (
        <>
          <rect x="17" y="14" width="30" height="39" rx="4" />
          <path d="M26 14v-3h12v3M24 27l3 3 5-6M36 28h5M24 40l3 3 5-6M36 41h5" />
        </>
      ) : (
        <>
          <path d="M10 38h44l-7 11H20zM17 38V22h30v16M26 22v16M37 22v16M27 22v-7h10v7M12 53q5-5 10 0t10 0 10 0 10 0" />
        </>
      )}
    </svg>
  );
}

function SourceCardView({
  item,
  fragment = false,
  contact = false,
}: {
  item: SourceCard;
  fragment?: boolean;
  contact?: boolean;
}) {
  const Heading = fragment ? 'p' : 'h3';
  return (
    <article className={`mango-cards__card${fragment ? ' mango-cards__shard-copy' : ''}`}>
      <div className="mango-cards__card__head">
        <p className="mango-cards__card__en">{item.label}</p>
        <Heading className="mango-cards__card__name">{item.title}</Heading>
        <SourceIcon label={item.label} />
      </div>
      <p className="mango-cards__card__desc">{item.detail}</p>
      {contact ? <span className="mango-cards__contact-edge" aria-hidden="true" /> : null}
    </article>
  );
}

// Tiny particles have fixed seeds, so reverse scrolling follows the same paths.
// Unlike B, C doesn't duplicate an entire card for every particle.
const dustThreshold = (x: number, y: number) =>
  Math.min(
    0.96,
    Math.max(
      0.04,
      0.07 +
        (1 - x) * 0.46 +
        noise(Math.floor(x * 192) + Math.floor(y * 80) * 192 + 1200) * 0.32 +
        Math.sin(y * 10) * 0.045 +
        noise(Math.floor(x * 12) + Math.floor(y * 6) * 12 + 1600) * 0.07,
    ),
  );

const DUST = Array.from({ length: 480 }, (_, index) => {
  const x = (((index % 24) + noise(index + 200) * 0.8) / 24) * 100;
  const y = ((Math.floor(index / 24) + noise(index + 300) * 0.8) / 20) * 100;
  return {
    '--dust-left': `${x}%`,
    '--dust-top': `${y}%`,
    '--dust-size': `${1 + noise(index + 400) ** 2 * 3.2}px`,
    '--dust-x': `${90 + noise(index + 500) * 240}px`,
    '--dust-y': `${-40 - noise(index + 600) * 180}px`,
    '--dust-rotation': `${noise(index + 700) * 240}deg`,
    '--dust-color': ['#2c323a', '#4b535f', '#bdc3cc', '#ffc16b', '#ff9400'][index % 5],
    '--dust-emission': dustThreshold(x / 100, y / 100),
  } as Variables;
});

/** StorySection owns presentation; effect selects the reusable A/B/C choreography. */
export function MangoCardInteraction({
  id = 'mango-card-interaction',
  effect = 'A',
  sources = MANGO_SOURCES,
  className = '',
}: MangoCardInteractionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleId = useId();
  useCardAnimation(sectionRef, effect, sources);

  return (
    <section
      className={`mango-cards ${className}`.trim()}
      id={id}
      ref={sectionRef}
      data-effect={effect}
      style={{ '--dust-mask': `url("${dustMask}")` } as Variables}
      aria-labelledby={titleId}
    >
      <div className="mango-cards__stage">
        <div className="mango-cards__inner">
          <div className="mango-cards__copy">
            <h2 className="mango-cards__title" id={titleId}>
              <span className="mango-cards__title__line">차량 정보부터 선적까지,</span>{' '}
              <span className="mango-cards__title__line mango-cards__title__line--accent">
                한곳에서 확인하세요.
              </span>
            </h2>
            <p className="mango-cards__desc">
              경매 확인, 차량 진단, 수출 진행에 필요한 정보를 모았습니다.
            </p>
          </div>
          <div className="mango-cards__panel">
            <div className="mango-cards__glow" aria-hidden="true">
              <span className="mango-cards__landing-ring" />
              <div className="mango-cards__landing-burst">
                {Array.from({ length: 16 }, (_, index) => (
                  <span
                    className="mango-cards__landing-particle"
                    style={{ '--burst-size': `${4 + (index % 4) * 1.5}px` } as Variables}
                    key={index}
                  />
                ))}
              </div>
            </div>
            <div className="mango-cards__list">
              {sources.map((item, index) => (
                <div className="mango-cards__slot" key={`${item.label}-${index}`}>
                  <div className="mango-cards__flight">
                    <SourceCardView item={item} contact={effect === 'A'} />
                    {effect === 'B' ? (
                      <div className="mango-cards__fragments" aria-hidden="true" inert>
                        {SHARDS.map((style, index) => (
                          <div className="mango-cards__shard" style={style} key={index}>
                            <div className="mango-cards__shard-surface">
                              <SourceCardView item={item} fragment />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {effect === 'C' ? (
                      <div className="mango-cards__dust" aria-hidden="true" inert>
                        {DUST.map((style, particleIndex) => (
                          <span
                            className="mango-cards__dust-particle"
                            style={style}
                            key={particleIndex}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            {effect === 'A' ? (
              <div className="mango-cards__contact-fx" aria-hidden="true" inert />
            ) : null}
            <div className="mango-cards__web-anchor">
              <div className="mango-cards__web-motion">
                <div className="mango-cards__landing">
                  <article className="mango-cards__web">
                    <div className="mango-cards__web__copy">
                      <h3 className="mango-cards__web__title">망고카</h3>
                      <p className="mango-cards__web__desc">
                        차량을 고르는 순간부터 선적까지
                      </p>
                    </div>
                    <p className="mango-cards__web__mark" aria-hidden="true">
                      MANGO
                    </p>
                    <div className="mango-cards__web__visual-wr">
                      <img
                        className="mango-cards__web__visual"
                        src={mangoVisual}
                        alt=""
                        width={1535}
                        height={1024}
                        draggable={false}
                      />
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mango-cards__scroll-hint" aria-hidden="true">
          <span className="mango-cards__scroll-line" />
          <span>아래로 스크롤해 보세요</span>
        </div>
      </div>
    </section>
  );
}

export default MangoCardInteraction;
