<!-- src/cards/music/Card.svelte -->
<!-- A song ready to play, the albums, or the songs of one. Only a tap starts a sound. -->
<script lang="ts">
  import type { CardProps } from "@smartcog/shared/cardProps";
  import type { CardView } from "../../kit/defineCard.svelte";
  import { bringIntoSight, getStep } from "../../kit/focus";
  import { isWebAddress } from "../../kit/links";
  import Picture from "../../kit/Picture.svelte";
  import type { MusicWords } from "./index";

  type Album = CardProps<"music">["albums"][number];
  type Song = Album["songs"][number];
  let { props, focus, words, send }: CardView<"music", MusicWords> = $props();

  const album = $derived(props.playing === null && props.albums.length === 1 ? props.albums[0] : undefined);
  const ids = $derived(props.albums.map((one) => one.id));

  // One sound for the whole card, so a new song always stops the one before
  let audio = $state<HTMLAudioElement>();
  let address = $state<string | null>(null);
  let isPaused = $state(true);
  let at = $state(0);
  let length = $state(0);

  async function toggle(song: Song): Promise<void> {
    if (!isWebAddress(song.audioUrl)) return;
    if (address === song.audioUrl && !isPaused) return audio?.pause();
    if (address !== song.audioUrl) {
      address = song.audioUrl;
      at = 0;
      audio!.src = song.audioUrl;
    }
    // A song that can't be loaded just stays paused
    await audio?.play().catch(() => {});
  }
  const isPlaying = (song: Song): boolean => address !== null && address === song.audioUrl && !isPaused;
</script>

{#snippet play(song: Song, isLarge: boolean)}
  <button type="button" class={["play", isLarge && "large"]} disabled={!isWebAddress(song.audioUrl)} aria-label="{isPlaying(song) ? words.pause : words.play}: {song.title}" onclick={() => toggle(song)}>
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={isPlaying(song) ? "M4 3h3v10H4zM9 3h3v10H9z" : "M5 2.800v10.400L13 8z"} /></svg>
  </button>
{/snippet}

{#snippet links(song: Song)}
  {@const known = Object.entries(song.links).filter(([, url]) => isWebAddress(url))}
  {#if known.length > 0}
    <p class="chips">{#each known as [name, url] (name)}<a class="chip" href={url} target="_blank" rel="noopener">{name.replaceAll("_", " ")}</a>{/each}</p>
  {/if}
{/snippet}

<!-- svelte-ignore a11y_media_has_caption -->
<audio bind:this={audio} bind:paused={isPaused} bind:currentTime={at} bind:duration={length} preload="none"></audio>

{#if props.playing !== null}
  {@const song = props.playing}
  <section class="panel narrow">
    <div class="body">
      <Picture src={song.coverUrl} alt={song.album} shape="square" eager />
      <div class="line">
        <div class="stack"><h2 class="title large"><bdi>{song.title}</bdi></h2><p class="kicker"><bdi>{song.artist}</bdi>, <bdi>{song.album}</bdi></p></div>
        {@render play(song, true)}
      </div>
      <div class="way"><i style:width="{length > 0 ? (at / length) * 100 : 0}%"></i></div>
      {@render links(song)}
    </div>
  </section>
{:else if album !== undefined}
  <section class="panel narrow">
    <div class="body">
      <div class="item">
        <div class="cover"><Picture src={album.coverUrl} alt="" shape="square" eager /></div>
        <div class="stack"><h2 class="title large"><bdi>{album.name}</bdi></h2><p class="kicker"><bdi>{album.artist}</bdi>, <span class="number">{album.year}</span></p></div>
      </div>
      <ol>
        {#each album.songs as song (song.id)}
          <li class="item song">{@render play(song, false)}<p class="title grow"><bdi>{song.title}</bdi></p><p class="kicker number">{song.length}</p></li>
        {/each}
      </ol>
    </div>
  </section>
{:else if props.albums.length === 0}
  <section class="panel narrow"><div class="body"><p class="text">{words.none}</p></div></section>
{:else}
  <ul class="row">
    {#each props.albums as one (one.id)}
      {@const step = getStep(one.id, focus, ids)}
      <li class={["panel", step]} {@attach bringIntoSight(step === "ahead")}>
        <button type="button" class="tile" onclick={() => send("SHOW_ALBUM", { id: one.id })}>
          <span class="body"><Picture src={one.coverUrl} shape="square" /><span class="stack"><span class="title"><bdi>{one.name}</bdi></span><span class="kicker number">{one.year}</span></span></span>
        </button>
      </li>
    {/each}
  </ul>
{/if}
