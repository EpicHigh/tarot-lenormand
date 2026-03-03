import { tarotDeck } from '$lib/data/tarot';
import { lenormandDeck } from '$lib/data/lenormand';
import { shuffle } from '$lib/utils/shuffle';
import type { PileCard, DrawnCard } from '$lib/types/cards';

const TAROT_PICK_COUNT = 3;
const LENORMAND_PICK_COUNT = 2;

function createPile(deck: 'tarot' | 'lenormand'): PileCard[] {
  const source = deck === 'tarot' ? tarotDeck : lenormandDeck;
  return shuffle(source).map((card) => ({ card, deck }));
}

export function createGameState() {
  let tarotPile = $state<PileCard[]>(createPile('tarot'));
  let lenormandPile = $state<PileCard[]>(createPile('lenormand'));
  let selected = $state<DrawnCard[]>([]);

  const tarotSelected = $derived(selected.filter((c) => c.deck === 'tarot').length);
  const lenormandSelected = $derived(selected.filter((c) => c.deck === 'lenormand').length);
  const tarotDone = $derived(tarotSelected >= TAROT_PICK_COUNT);
  const lenormandDone = $derived(lenormandSelected >= LENORMAND_PICK_COUNT);
  const allDone = $derived(tarotDone && lenormandDone);
  const currentPhase = $derived<'tarot' | 'lenormand'>(tarotDone ? 'lenormand' : 'tarot');

  function pickCard(deck: 'tarot' | 'lenormand', index: number) {
    if (deck === 'tarot' && tarotDone) return;
    if (deck === 'lenormand' && (lenormandDone || !tarotDone)) return;

    const pile = deck === 'tarot' ? tarotPile : lenormandPile;
    const card = pile[index];
    if (!card || card.picked) return;

    if (deck === 'tarot') {
      tarotPile = tarotPile.map((c, i) => (i === index ? { ...c, picked: true } : c));
    } else {
      lenormandPile = lenormandPile.map((c, i) => (i === index ? { ...c, picked: true } : c));
    }

    selected = [...selected, { card: card.card, deck: card.deck, revealed: true }];
  }

  function reset() {
    tarotPile = createPile('tarot');
    lenormandPile = createPile('lenormand');
    selected = [];
  }

  function getCopyText(): string {
    const tarot = selected
      .filter((c) => c.deck === 'tarot')
      .map((c) => c.card.name)
      .join(', ');
    const lenormand = selected
      .filter((c) => c.deck === 'lenormand')
      .map((c) => c.card.name)
      .join(', ');
    return `Tarot: ${tarot} | Lenormand: ${lenormand}`;
  }

  return {
    get tarotPile() {
      return tarotPile;
    },
    get lenormandPile() {
      return lenormandPile;
    },
    get selected() {
      return selected;
    },
    get tarotDone() {
      return tarotDone;
    },
    get lenormandDone() {
      return lenormandDone;
    },
    get allDone() {
      return allDone;
    },
    get currentPhase() {
      return currentPhase;
    },
    pickCard,
    reset,
    getCopyText
  };
}
