import type { SourceCard } from './sources';

export type CardEffect = 'A' | 'B' | 'C';

export type MangoCardInteractionProps = {
  id?: string;
  effect?: CardEffect;
  sources?: readonly SourceCard[];
  className?: string;
};
