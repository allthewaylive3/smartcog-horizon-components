<!-- src/cards/reviews/Card.svelte -->
<!-- What customers say: the score, how it spreads, and their own words. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import { writeDay } from "../../kit/dates";
  import { isWebAddress } from "../../kit/links";
  import type { ReviewsWords } from "./index";

  let { props, words, locale }: CardView<"reviews", ReviewsWords> = $props();

  const most = $derived(Math.max(1, ...props.spread));
  const count = $derived(new Intl.NumberFormat(locale).format(props.total));
</script>

{#snippet stars(score: number)}
  <span class="stars" role="img" aria-label={words.stars.replace("{score}", String(score))}><i style:width="{(score / 5) * 100}%">★★★★★</i>★★★★★</span>
{/snippet}

<ul class="row">
  <li class="panel">
    <div class="body">
      <div class="stack">
        <p class="label"><bdi>{props.name}</bdi></p>
        <p class="amount">{props.score}</p>
        {@render stars(props.score)}
        <p class="kicker">{props.scoreLabel === "" ? "" : `${props.scoreLabel}, `}{words.total.replace("{count}", count)}</p>
      </div>
      {#if props.spread.length === 5}
        <ul class="spread">{#each props.spread as many, index (index)}<li><span class="number">{5 - index}</span><b><i style:width="{(many / most) * 100}%"></i></b></li>{/each}</ul>
      {/if}
      {#if props.summary !== ""}<p class="text">{props.summary}</p>{/if}
      {#if isWebAddress(props.url)}<a class="button plain" href={props.url} target="_blank" rel="noopener">{words.all}</a>{/if}
    </div>
  </li>
  {#each props.reviews as review (review.id)}
    <li class="panel">
      <div class="body">
        <div class="stack">{@render stars(review.stars)}<h2 class="title"><bdi>{review.title}</bdi></h2></div>
        <p class="text words" dir="auto">{review.words}</p>
        <p class="kicker"><bdi>{review.author}</bdi>, {writeDay(review.date.slice(0, 10), locale, { day: "numeric", month: "short", year: "numeric" })}</p>
        {#if review.reply !== null && review.reply !== ""}<p class="kicker reply" dir="auto">{review.reply}</p>{/if}
      </div>
    </li>
  {/each}
</ul>
