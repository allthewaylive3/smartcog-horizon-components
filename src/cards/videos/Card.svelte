<!-- src/cards/videos/Card.svelte -->
<!-- Videos and photos. A video's player loads only when it is tapped, so YouTube hears nothing before that. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import { bringIntoSight, getStep } from "../../kit/focus";
  import { isWebAddress } from "../../kit/links";
  import Picture from "../../kit/Picture.svelte";
  import type { VideosWords } from "./index";

  let { props, focus, words, send }: CardView<"videos", VideosWords> = $props();

  // The only players a card opens
  const PLAYERS = ["www.youtube-nocookie.com", "www.youtube.com", "player.vimeo.com"];
  const isPlayer = (address: string): boolean => isWebAddress(address) && PLAYERS.includes(new URL(address).hostname);

  const only = $derived(props.videos.length === 1 ? props.videos[0] : undefined);
  const ids = $derived(props.videos.map((video) => video.id));
  let playing = $state<string | null>(null);
  let opened = $state<number | null>(null);
  const photo = $derived(opened === null ? undefined : props.photos[opened]);
</script>

{#snippet mark()}<span class="mark" aria-hidden="true"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 2.800v10.400L13 8z" /></svg></span>{/snippet}

{#if only !== undefined}
  <section class="panel wide">
    <div class="body">
      {#if playing === only.id && isPlayer(only.embedUrl)}
        <iframe class="photo wide" src="{only.embedUrl}?autoplay=1" title={only.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      {:else}
        <button type="button" class="tile cover" disabled={!isPlayer(only.embedUrl)} aria-label="{words.play}: {only.title}" onclick={() => (playing = only.id)}><Picture src={only.thumbnailUrl} shape="wide" eager />{@render mark()}</button>
      {/if}
      <div class="stack"><h2 class="title"><bdi>{only.title}</bdi></h2><p class="kicker">{only.about}</p></div>
    </div>
  </section>
{:else if props.videos.length > 0}
  <ul class="row">
    {#each props.videos as video (video.id)}
      {@const step = getStep(video.id, focus, ids)}
      <li class={["panel", step]} {@attach bringIntoSight(step === "ahead")}>
        <button type="button" class="tile" onclick={() => send("SHOW_VIDEO", { id: video.id })}>
          <span class="body"><span class="cover"><Picture src={video.thumbnailUrl} shape="wide" />{@render mark()}</span><span class="stack"><span class="title clamp"><bdi>{video.title}</bdi></span><span class="kicker">{video.about}</span></span></span>
        </button>
      </li>
    {/each}
  </ul>
{/if}

{#if props.photos.length > 0}
  <section class="panel wide">
    <div class="body">
      {#if photo !== undefined}
        <button type="button" class="tile" aria-label={words.back} onclick={() => (opened = null)}><Picture src={photo.url} alt={photo.alt} shape="whole" eager /></button>
        <div class="line"><p class="kicker">{photo.alt}</p><button type="button" class="button plain" onclick={() => (opened = null)}>{words.back}</button></div>
      {:else}
        <ul class="photos">
          {#each props.photos as one, index (one.url)}<li><button type="button" class="tile" aria-label="{words.open}: {one.alt}" onclick={() => (opened = index)}><Picture src={one.url} shape="square" /></button></li>{/each}
        </ul>
      {/if}
    </div>
  </section>
{/if}
{#if props.videos.length === 0 && props.photos.length === 0}<section class="panel wide"><div class="body"><p class="text">{words.none}</p></div></section>{/if}
