<!-- src/cards/product/Card.svelte -->
<!-- One product: its picture, what there is to choose, and Add. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import Picture from "../../kit/Picture.svelte";
  import type { ProductWords } from "./index";

  let { props, words, send }: CardView<"product", ProductWords> = $props();

  const product = $derived(props.product);
  // What was tapped, by option; until then the usual choice counts
  let picked = $state<Record<string, string>>({});
  const chosen = $derived(Object.fromEntries(product.options.map(({ id, choices }) => [id, picked[id] ?? choices.find((choice) => choice.isDefault)?.value])));
  const isReady = $derived(product.isAvailable && product.options.every((option) => !option.isRequired || chosen[option.id] !== undefined));

  const add = () =>
    send("ADD_ITEM", { id: product.id, quantity: 1, options: Object.entries(chosen).flatMap(([id, value]) => (value === undefined ? [] : [{ id, value }])) });
</script>

<article class="panel narrow">
  <div class="body">
    <Picture src={product.imageUrl} alt={product.name} shape="whole" eager />
    <div class="stack">
      {#if product.brand !== ""}<p class="kicker"><bdi>{product.brand}</bdi></p>{/if}
      <h2 class="title large"><bdi>{product.name}</bdi></h2>
      {#if product.description !== ""}<p class="text">{product.description}</p>{/if}
    </div>

    {#each product.options as option (option.id)}
      <div class="field" role="radiogroup" aria-label={option.label}>
        <span>{option.label}</span>
        <div class="chips">
          {#each option.choices as choice (choice.value)}
            <button type="button" role="radio" class="chip" aria-checked={chosen[option.id] === choice.value} onclick={() => (picked[option.id] = choice.value)}>
              {choice.label}{#if choice.extra !== null}<small class="number"><bdi>{choice.extra}</bdi></small>{/if}
            </button>
          {/each}
        </div>
      </div>
    {/each}

    {#if product.details.length > 0}
      <dl class="facts">
        {#each product.details as detail (detail.label)}<div><dt>{detail.label}</dt><dd>{detail.value}</dd></div>{/each}
      </dl>
    {/if}

    <div class="line">
      <p class="price">
        <bdi>{product.price}</bdi>
        {#if product.originalPrice !== null}<s><span class="hidden">{words.was} </span><bdi>{product.originalPrice}</bdi></s>{/if}
      </p>
      <Button onclick={add} disabled={!isReady}>{product.isAvailable ? words.add : words.soldOut}</Button>
    </div>
  </div>
</article>
