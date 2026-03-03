<script lang="ts">
  import '../app.css';

  let { children } = $props();
</script>

<svelte:head>
  <title>Fortune - Tarot & Lenormand</title>
</svelte:head>

{@render children()}
