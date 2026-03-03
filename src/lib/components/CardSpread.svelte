<script lang="ts">
  import type { PileCard, DrawnCard } from '$lib/types/cards';
  import Card from './Card.svelte';

  interface Props {
    tarotPile: PileCard[];
    lenormandPile: PileCard[];
    selected: DrawnCard[];
    tarotDone: boolean;
    lenormandDone: boolean;
    onpick: (deck: 'tarot' | 'lenormand', index: number) => void;
  }

  let { tarotPile, lenormandPile, selected, tarotDone, lenormandDone, onpick }: Props = $props();

  const selectedTarot = $derived(selected.filter((c) => c.deck === 'tarot'));
  const selectedLenormand = $derived(selected.filter((c) => c.deck === 'lenormand'));

  const tarotPlaceholders = $derived(3 - selectedTarot.length);
  const lenormandPlaceholders = $derived(2 - selectedLenormand.length);
</script>

<!-- Selected zone -->
<div class="selected-zone">
  <span class="zone-label">Your Reading</span>
  <div class="selected-row">
    {#each selectedTarot as card, i (i)}
      <Card variant="selected" drawnCard={card} />
    {/each}
    {#each Array(tarotPlaceholders) as _, i (i)}
      <Card variant="placeholder" deck="tarot" />
    {/each}

    <div class="divider"></div>

    {#each selectedLenormand as card, i (i)}
      <Card variant="selected" drawnCard={card} />
    {/each}
    {#each Array(lenormandPlaceholders) as _, i (i)}
      <Card variant="placeholder" deck="lenormand" />
    {/each}
  </div>
</div>

<!-- Pile zone -->
<div class="pile-zone">
  <span class="zone-label">Choose Your Cards</span>

  {#if !tarotDone}
    <div class="pile-section">
      <span class="pile-label tarot-label">Tarot — pick {3 - selectedTarot.length}</span>
      <div class="pile-cards tarot-pile">
        {#each tarotPile as pileCard, i (i)}
          {#if pileCard.picked}
            <div class="pile-gap"></div>
          {:else}
            <Card variant="pile" {pileCard} onclick={() => onpick('tarot', i)} />
          {/if}
        {/each}
      </div>
    </div>
  {/if}

  {#if tarotDone && !lenormandDone}
    <div class="pile-section">
      <span class="pile-label lenormand-label">
        Lenormand — pick {2 - selectedLenormand.length}
      </span>
      <div class="pile-cards lenormand-pile">
        {#each lenormandPile as pileCard, i (i)}
          {#if pileCard.picked}
            <div class="pile-gap"></div>
          {:else}
            <Card variant="pile" {pileCard} onclick={() => onpick('lenormand', i)} />
          {/if}
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .selected-zone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .zone-label {
    font-family: 'Cinzel', serif;
    font-size: 0.85rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--silver);
    opacity: 0.7;
  }

  .selected-row {
    display: flex;
    align-items: center;
    gap: 12px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .divider {
    width: 1px;
    height: 160px;
    background: linear-gradient(to bottom, transparent, rgba(192, 192, 192, 0.3), transparent);
    margin: 0 8px;
  }

  .pile-zone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .pile-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    animation: fade-in 0.4s ease;
  }

  .pile-label {
    font-family: 'Cinzel', serif;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .tarot-label {
    color: var(--gold);
  }

  .lenormand-label {
    color: var(--silver);
  }

  .pile-cards {
    display: flex;
    gap: 4px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .pile-cards.tarot-pile {
    max-width: 960px;
  }

  .pile-cards.lenormand-pile {
    max-width: 432px;
  }

  .pile-gap {
    width: 44px;
    height: 66px;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 600px) {
    .selected-row {
      gap: 8px;
    }

    .divider {
      height: 120px;
      margin: 0 4px;
    }

    .pile-cards {
      gap: 2px;
    }

    .pile-gap {
      width: 28px;
      height: 42px;
    }
  }
</style>
