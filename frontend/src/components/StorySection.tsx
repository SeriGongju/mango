import MangoCardInteraction from './story/MangoCardInteraction';
import type { CardEffect } from './story/types';
import './StorySection.css';

/** A: collision flight, B: shards, C: progressive dust disintegration. */
export default function StorySection({ effect = 'A' }: { effect?: CardEffect }) {
  return <MangoCardInteraction id="story" className="story-section" effect={effect} />;
}
