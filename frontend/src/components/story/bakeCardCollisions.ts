import { Bodies, Body, Composite, Engine, Events, type IEventCollision } from 'matter-js';

// Rigid-body trajectory baking for effect A.
type CardBox = { x: number; y: number; width: number; height: number };
type Frame = { progress: number; x: number; y: number; rotation: number; opacity: number };
type Contact = {
  progress: number;
  x: number;
  y: number;
  strength: number;
  cards: number[];
  kind: 'web' | 'card';
};
export type CollisionBake = { hitAt: number; frames: Frame[][]; contacts: Contact[] };
export type CollisionGeometry = {
  cards: CardBox[];
  webX: number;
  webTop: number;
  webWidth: number;
  webHeight: number;
  fromY: number;
  riseStart: number;
  riseEnd: number;
};
// Matter 0.20 implements updateVelocity; @types/matter-js omits this argument.
const setColliderPosition = Body.setPosition as (
  body: Body,
  position: { x: number; y: number },
  updateVelocity: boolean,
) => void;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** Same rigid-body mechanism as the reference: the rising card is a moving
 * collider. Other cards receive real collision impulses, not individual exits.
 * Bake once; CSS/WAAPI scrubs the result without running physics on scroll. */
export function bakeCardCollisions(g: CollisionGeometry): CollisionBake {
  const webTopAt = (progress: number) => {
    const t = clamp((progress - g.riseStart) / (g.riseEnd - g.riseStart));
    return g.webTop + g.fromY * (1 - t) + (g.webHeight * (1 - (0.9 + t * 0.1))) / 2;
  };
  let lo = g.riseStart;
  let hi = g.riseEnd;
  const last = g.cards[g.cards.length - 1];
  for (let step = 0; step < 24; step++) {
    const mid = (lo + hi) / 2;
    if (webTopAt(mid) <= last.y + last.height) hi = mid;
    else lo = mid;
  }
  const hitAt = hi;
  const steps = 150;
  const engine = Engine.create({
    positionIterations: 12,
    velocityIterations: 10,
    constraintIterations: 4,
  });
  engine.gravity.y = 0;
  const records = g.cards.map((box) => ({
    box,
    body: Bodies.rectangle(box.x + box.width / 2, box.y + box.height / 2, box.width, box.height, {
      restitution: 0.7,
      friction: 0.12,
      frictionAir: 0.012,
      density: 0.0012,
      chamfer: { radius: Math.min(16, box.height / 4) },
    }),
    hit: false,
  }));
  const indices = new Map(records.map((r, index) => [r.body.id, index]));
  const web = Bodies.rectangle(g.webX, webTopAt(hitAt) + g.webHeight / 2, g.webWidth, g.webHeight, {
    isStatic: true,
    restitution: 0.3,
    chamfer: { radius: 23 },
  });
  Composite.add(engine.world, [...records.map((r) => r.body), web]);
  const contacts: Contact[] = [];
  const lastPairFrame = new Map<string, number>();
  let frame = 0;
  const progressAt = (f: number) => hitAt + ((1 - hitAt) * f) / steps;
  const onCollision = (event: IEventCollision<Engine>) => {
    for (const pair of event.pairs) {
      const a = pair.bodyA;
      const b = pair.bodyB;
      const moving = a === web ? b : b === web ? a : null;
      const support = pair.collision.supports[0];
      if (moving) {
        const index = indices.get(moving.id);
        if (index === undefined || records[index].hit) continue;
        records[index].hit = true;
        Body.setVelocity(moving, { x: [-1.6, 2.2, -1.2][index % 3], y: -9 });
        Body.setAngularVelocity(moving, [-0.05, 0.06, -0.04][index % 3]);
        contacts.push({
          progress: progressAt(frame),
          x: support?.x ?? moving.position.x,
          y: webTopAt(progressAt(frame)),
          strength: 0.8,
          cards: [index],
          kind: 'web',
        });
        continue;
      }
      const ai = indices.get(a.id);
      const bi = indices.get(b.id);
      if (ai === undefined || bi === undefined) continue;
      const speed = Math.hypot(a.velocity.x - b.velocity.x, a.velocity.y - b.velocity.y);
      const key = [ai, bi].sort().join('-');
      if (speed < 3 || frame - (lastPairFrame.get(key) ?? -100) < 18) continue;
      lastPairFrame.set(key, frame);
      contacts.push({
        progress: progressAt(frame),
        x: support?.x ?? (a.position.x + b.position.x) / 2,
        y: support?.y ?? (a.position.y + b.position.y) / 2,
        strength: Math.min(0.65, speed / 14),
        cards: [ai, bi],
        kind: 'card',
      });
    }
  };
  Events.on(engine, 'collisionStart', onCollision);
  const frames: Frame[][] = records.map(() => []);
  for (frame = 0; frame <= steps; frame++) {
    if (frame) {
      setColliderPosition(
        web,
        { x: g.webX, y: webTopAt(progressAt(frame)) + g.webHeight / 2 },
        true,
      );
      Engine.update(engine, 1000 / 60);
    }
    records.forEach(({ body, box }, index) => {
      frames[index].push({
        progress: progressAt(frame),
        x: body.position.x - box.x - box.width / 2,
        y: body.position.y - box.y - box.height / 2,
        rotation: (body.angle * 180) / Math.PI,
        opacity: clamp((body.position.y + box.height) / (box.height * 1.2)),
      });
    });
  }
  Events.off(engine, 'collisionStart', onCollision);
  Composite.clear(engine.world, false, true);
  Engine.clear(engine);
  return { hitAt, frames, contacts };
}

export function collisionKeyframes(bake: CollisionBake, prefix: string) {
  const percent = (n: number) => `${(n * 100).toFixed(5)}%`;
  const round = (n: number) => n.toFixed(4);
  return bake.frames
    .map((frames, index) => {
      const hits = bake.contacts.filter((hit) => hit.cards.includes(index));
      const transform = frames
        .map(
          (f) =>
            `${percent(f.progress)}{transform:translate(${round(f.x)}px,${round(f.y)}px) rotate(${round(f.rotation)}deg)}`,
        )
        .join('');
      const opacity = frames
        .map((f) => `${percent(f.progress)}{opacity:${round(f.opacity)}}`)
        .join('');
      // A contact pulse rides with the card. Its timing follows actual collisions.
      const pulse = [0, ...Array.from({ length: 301 }, (_, i) => i / 300)]
        .map((progress) => {
          const power = Math.max(
            0,
            ...hits.map((hit) => {
              const age = progress - hit.progress;
              return age >= 0 && age <= 0.045 ? hit.strength * (1 - age / 0.045) : 0;
            }),
          );
          return `${percent(progress)}{opacity:${round(power)}}`;
        })
        .join('');
      return `@keyframes ${prefix}-flight-${index}{0%{transform:translate(0,0) rotate(0)}${transform}}\n@keyframes ${prefix}-fade-${index}{0%{opacity:1}${opacity}}\n@keyframes ${prefix}-edge-${index}{${pulse}}`;
    })
    .join('\n');
}
