<!-- src/kit/Picture.svelte -->
<!-- A picture from a company's own site. One that is missing or doesn't load leaves its quiet background. -->
<script lang="ts">
  import { isWebAddress } from "./links";

  let { src, alt = "", shape = "", eager = false }: { src: string; alt?: string; shape?: string; eager?: boolean } = $props();

  let failed = $state<string | null>(null);
</script>

<div class={["photo", shape]}>
  {#if isWebAddress(src) && failed !== src}
    <img {src} {alt} loading={eager ? "eager" : "lazy"} decoding="async" referrerpolicy="no-referrer" onerror={() => (failed = src)} />
  {/if}
</div>
