<script lang="ts">
  import { createGameState } from '$lib/state/game.svelte';
  import CardSpread from '$lib/components/CardSpread.svelte';
  import CopyButton from '$lib/components/CopyButton.svelte';
  import ResetButton from '$lib/components/ResetButton.svelte';

  const game = createGameState();
</script>

<main>
  <h1>Fortune</h1>
  <p class="subtitle">Tarot & Lenormand Reading</p>

  <CardSpread
    tarotPile={game.tarotPile}
    lenormandPile={game.lenormandPile}
    selected={game.selected}
    tarotDone={game.tarotDone}
    lenormandDone={game.lenormandDone}
    onpick={(deck, index) => game.pickCard(deck, index)}
  />

  <div class="actions">
    {#if game.allDone}
      <CopyButton getText={() => game.getCopyText()} />
    {/if}
    <ResetButton onreset={() => game.reset()} />
  </div>
</main>

<style>
  main {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding: 24px 16px 32px;
    gap: 24px;
  }

  h1 {
    font-family: 'Cinzel', serif;
    font-size: 2.4rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--gold) 0%, #f0e68c 50%, var(--gold) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: 0.15em;
  }

  .subtitle {
    font-size: 0.85rem;
    color: var(--silver);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-top: -20px;
    opacity: 0.7;
  }

  .actions {
    display: flex;
    gap: 16px;
    margin-top: 8px;
  }

  @media (max-width: 600px) {
    main {
      padding: 16px 12px 24px;
      gap: 16px;
    }

    h1 {
      font-size: 1.8rem;
    }
  }
</style>
