<script lang="ts">
  interface Props {
    onreset: () => void;
  }

  let { onreset }: Props = $props();
</script>

<button class="reset-btn" onclick={onreset}> Draw Again </button>

<style>
  .reset-btn {
    font-family: 'Cinzel', serif;
    font-size: 0.9rem;
    padding: 10px 32px;
    background: transparent;
    color: var(--silver);
    border: 1px solid var(--silver);
    border-radius: 6px;
    cursor: pointer;
    letter-spacing: 0.1em;
    transition: all 0.3s ease;
  }

  .reset-btn:hover {
    background: rgba(192, 192, 192, 0.1);
    box-shadow: 0 0 12px rgba(192, 192, 192, 0.2);
  }
</style>
