<!-- src/cards/people/Card.svelte -->
<!-- The people of a band or a team. One alone tells their story. -->
<script lang="ts">
  import type { CardView } from "../../kit/defineCard.svelte";
  import { bringIntoSight, getStep } from "../../kit/focus";
  import { isWebAddress } from "../../kit/links";
  import Picture from "../../kit/Picture.svelte";
  import type { PeopleWords } from "./index";

  let { props, focus, words, send }: CardView<"people", PeopleWords> = $props();

  const only = $derived(props.people.length === 1 ? props.people[0] : undefined);
  const ids = $derived(props.people.map((person) => person.id));
</script>

{#if props.people.length === 0}
  <section class="panel narrow"><div class="body"><p class="text">{words.none}</p></div></section>
{:else if only !== undefined}
  <section class="panel narrow">
    <div class="body">
      <div class="item">
        <div class="face"><Picture src={only.imageUrl} alt="" shape="circle" eager /></div>
        <div class="stack"><h2 class="title large"><bdi>{only.name}</bdi></h2><p class="kicker">{only.role}</p></div>
      </div>
      {#if only.bio !== ""}<p class="text">{only.bio}</p>{/if}
      <dl class="facts">{#each only.facts.filter((fact) => fact.value !== "") as fact (fact.label)}<div><dt>{fact.label}</dt><dd>{fact.value}</dd></div>{/each}</dl>
      {#if Object.values(only.links).some(isWebAddress)}
        <p class="chips">{#each Object.entries(only.links).filter(([, url]) => isWebAddress(url)) as [name, url] (name)}<a class="chip" href={url} target="_blank" rel="noopener">{name}</a>{/each}</p>
      {/if}
    </div>
  </section>
{:else}
  <ul class="row">
    {#each props.people as person (person.id)}
      {@const step = getStep(person.id, focus, ids)}
      <li class={["panel", step]} {@attach bringIntoSight(step === "ahead")}>
        <button type="button" class="tile" onclick={() => send("SHOW_PERSON", { id: person.id })}>
          <span class="body centered"><span class="portrait"><Picture src={person.imageUrl} shape="circle" /></span><span class="stack"><span class="title"><bdi>{person.name}</bdi></span><span class="kicker">{person.role}</span></span></span>
        </button>
      </li>
    {/each}
  </ul>
{/if}
