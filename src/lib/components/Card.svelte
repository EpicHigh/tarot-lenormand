<script lang="ts">
  import type { DrawnCard, PileCard } from '$lib/types/cards';

  interface Props {
    variant: 'pile' | 'selected' | 'placeholder';
    pileCard?: PileCard;
    drawnCard?: DrawnCard;
    deck?: 'tarot' | 'lenormand';
    disabled?: boolean;
    onclick?: () => void;
  }

  let { variant, pileCard, drawnCard, deck, disabled = false, onclick }: Props = $props();

  const activeDeck = $derived(
    variant === 'pile' ? pileCard?.deck : variant === 'selected' ? drawnCard?.deck : deck
  );
  const borderColor = $derived(activeDeck === 'tarot' ? 'var(--gold)' : 'var(--silver)');
  const deckLabel = $derived(activeDeck === 'tarot' ? 'TAROT' : 'LENORMAND');
</script>

{#if variant === 'placeholder'}
  <div
    class="card placeholder"
    class:tarot={deck === 'tarot'}
    class:lenormand={deck === 'lenormand'}
    style="--border-color: {borderColor}"
  >
    <div class="placeholder-inner">
      <span class="placeholder-label">{deckLabel}</span>
    </div>
  </div>
{:else if variant === 'pile'}
  <button
    class="card pile"
    class:tarot={pileCard?.deck === 'tarot'}
    class:lenormand={pileCard?.deck === 'lenormand'}
    class:pile-disabled={disabled}
    style="--border-color: {borderColor}"
    onclick={disabled ? undefined : onclick}
    {disabled}
    aria-label="Pick card"
  >
    <div class="card-inner">
      <div class="card-back">
        <div class="card-pattern">
          <div class="symbol">&#10022;</div>
        </div>
      </div>
    </div>
  </button>
{:else}
  <div
    class="card selected-card revealed"
    class:tarot={drawnCard?.deck === 'tarot'}
    class:lenormand={drawnCard?.deck === 'lenormand'}
    style="--border-color: {borderColor}"
  >
    <div class="card-inner">
      <div class="card-back">
        <div class="card-pattern">
          <div class="symbol">&#10022;</div>
        </div>
      </div>
      <div class="card-front">
        <span class="deck-label">{deckLabel}</span>
        <span class="card-name">{drawnCard?.card.name}</span>
      </div>
    </div>
  </div>
{/if}

<style>
  .card {
    perspective: 800px;
    background: none;
    border: none;
    padding: 0;
  }

  /* Selected & Placeholder: normal size */
  .card.selected-card,
  .card.placeholder {
    width: 140px;
    height: 210px;
  }

  /* Pile: smaller */
  .card.pile {
    width: 44px;
    height: 66px;
    cursor: pointer;
    transition: transform 0.3s ease;
  }

  .card.pile:not(:disabled):hover {
    transform: translateY(-3px);
    filter: drop-shadow(0 0 10px var(--border-color));
  }

  .card.pile.pile-disabled {
    opacity: 0.35;
    cursor: default;
  }

  /* Placeholder */
  .placeholder-inner {
    width: 100%;
    height: 100%;
    border: 2px dashed var(--border-color);
    border-radius: 10px;
    opacity: 0.3;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .placeholder-label {
    font-family: 'Cinzel', serif;
    font-size: 0.6rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--border-color);
  }

  /* Card inner (shared by pile + selected) */
  .card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.6s ease;
  }

  .card.revealed .card-inner {
    transform: rotateY(180deg);
  }

  .card-back,
  .card-front {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    border-radius: 10px;
    border: 2px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .card-back {
    background: linear-gradient(135deg, #1a0a2e 0%, #0d0d2b 50%, #1a0a2e 100%);
  }

  .card-pattern {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background:
      radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 70% 70%, rgba(192, 192, 192, 0.08) 0%, transparent 50%);
  }

  .symbol {
    font-size: 2.5rem;
    color: rgba(212, 175, 55, 0.4);
  }

  .card.pile .symbol {
    font-size: 0.9rem;
  }

  .card.lenormand .symbol {
    color: rgba(192, 192, 192, 0.4);
  }

  .card-front {
    background: linear-gradient(160deg, #1a1a3e 0%, #0d0d2b 100%);
    transform: rotateY(180deg);
    flex-direction: column;
    gap: 12px;
    padding: 16px 10px;
    text-align: center;
  }

  .deck-label {
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--border-color);
    opacity: 0.8;
  }

  .card-name {
    font-family: 'Cinzel', serif;
    font-size: 0.95rem;
    color: #eee;
    line-height: 1.3;
  }

  @media (max-width: 600px) {
    .card.selected-card,
    .card.placeholder {
      width: 110px;
      height: 165px;
    }

    .card.pile {
      width: 28px;
      height: 42px;
    }

    .card.pile .symbol {
      font-size: 0.5rem;
    }

    .card-name {
      font-size: 0.8rem;
    }
  }
</style>
