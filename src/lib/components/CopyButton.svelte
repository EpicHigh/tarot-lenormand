<script lang="ts">
  import { copyToClipboard } from '$lib/utils/clipboard';

  interface Props {
    getText: () => string;
  }

  let { getText }: Props = $props();
  let copied = $state(false);

  async function handleCopy() {
    const success = await copyToClipboard(getText());
    if (success) {
      copied = true;
      setTimeout(() => (copied = false), 2000);
    }
  }
</script>

<button class="copy-btn" onclick={handleCopy}>
  {copied ? 'Copied!' : 'Copy'}
</button>

<style>
  .copy-btn {
    font-family: 'Cinzel', serif;
    font-size: 0.9rem;
    padding: 10px 32px;
    background: transparent;
    color: var(--gold);
    border: 1px solid var(--gold);
    border-radius: 6px;
    cursor: pointer;
    letter-spacing: 0.1em;
    transition: all 0.3s ease;
    animation: fade-in 0.5s ease;
  }

  .copy-btn:hover {
    background: rgba(212, 175, 55, 0.1);
    box-shadow: 0 0 12px rgba(212, 175, 55, 0.2);
  }

  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
