<!-- src/cards/product-list/Card.svelte -->
<!-- Products side by side, or the shop's brands or categories to choose from. -->
<script lang="ts">
  import type { ProductView } from "@smartcog/shared/cardProps";
  import type { CardView } from "../../kit/defineCard.svelte";
  import Button from "../../kit/Button.svelte";
  import { bringIntoSight, getStep } from "../../kit/focus";
  import Picture from "../../kit/Picture.svelte";
  import type { ProductListWords } from "./index";

  let { props, focus, words, send }: CardView<"product-list", ProductListWords> = $props();

  const ids = $derived(props.products.map((product) => product.id));
  const show = (product: ProductView) => send("SHOW_PRODUCT", { id: product.id });
  // Something to choose first, so its own card opens instead
  const press = (product: ProductView) => (product.options.length > 0 ? show(product) : send("ADD_ITEM", { id: product.id, quantity: 1 }));
</script>

{#if props.shelves !== undefined && props.shelves.length > 0}
  <section class="panel shelves">
    <div class="body">
      <p class="label">{props.shelves[0]?.kind === "brand" ? words.brands : words.categories}</p>
      <div class="chips">
        {#each props.shelves as shelf (shelf.name)}
          <button type="button" class="chip" onclick={() => send("SHOW_SHELF", { [shelf.kind]: shelf.name })}><bdi>{shelf.name}</bdi><small class="number">{shelf.count}</small></button>
        {/each}
      </div>
    </div>
  </section>
{:else if props.products.length === 0}
  <section class="panel shelves"><div class="body"><p class="text">{words.none}</p></div></section>
{:else}
  <ul class="row">
    {#each props.products as product (product.id)}
      {@const step = getStep(product.id, focus, ids)}
      <li class={["panel", step]} {@attach bringIntoSight(step === "ahead")}>
        <div class="body">
          <button type="button" class="tile" onclick={() => show(product)}>
            <Picture src={product.imageUrl} shape="whole" />
            <span class="stack under">
              <span class="title"><bdi>{product.name}</bdi></span>
              <span class="kicker clamp">{product.brand === "" ? product.description : product.brand}</span>
            </span>
          </button>
          <div class="line foot">
            <p class="price">
              <bdi>{product.price}</bdi>
              {#if product.originalPrice !== null}<s><span class="hidden">{words.was} </span><bdi>{product.originalPrice}</bdi></s>{/if}
            </p>
            <Button isSmall onclick={() => press(product)} disabled={!product.isAvailable} label="{product.isAvailable ? (product.options.length > 0 ? words.choose : words.add) : words.soldOut}: {product.name}">
              {product.isAvailable ? (product.options.length > 0 ? words.choose : words.add) : words.soldOut}
            </Button>
          </div>
        </div>
      </li>
    {/each}
  </ul>
  {#if props.total > props.products.length}<p class="more">{words.more.replace("{count}", String(props.total - props.products.length))}</p>{/if}
{/if}
