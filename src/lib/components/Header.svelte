<script lang="ts">
  import { resolve } from "$app/paths";
  import { quintOut } from "svelte/easing";
  import { slide } from "svelte/transition";

  let menuOpen: boolean = $state(false);
</script>

<svelte:document
  onclick={() => {
    menuOpen = false;
  }}
></svelte:document>

{#snippet menu()}
  <a href={resolve("projects/")}>Projects</a>
  <a href={resolve("music/")}>Music</a>
  <a href={resolve("photos/")}>Photos</a>
  <a href={resolve("words/")}>Words</a>
  <a href={resolve("about/")}>About</a>
{/snippet}

<header class="lg:sticky portrait:sticky top-0 z-50">
  <nav class="bg-zinc-900 sm:flex max-sm:divide-y max-sm:divide-zinc-600">
    <div class="flex justify-between px-3">
      <a class="text-xl font-semibold content-center py-4" href={resolve("/")}>Mystler.eu</a>
      <div class="sm:hidden py-2 content-center">
        <button
          type="button"
          class="btn w-10"
          onclick={(e) => {
            menuOpen = !menuOpen;
            e.stopPropagation();
          }}
          aria-label="Toggle Menu"
        >
          <i class="fa {menuOpen ? 'fa-xmark' : 'fa-bars'} w-4!"></i>
        </button>
      </div>
    </div>
    <div class="menu hidden sm:flex sm:flex-wrap">
      {@render menu()}
    </div>
    {#if menuOpen}
      <div transition:slide={{ easing: quintOut }} class="menu sm:hidden divide-y divide-zinc-700">
        {@render menu()}
      </div>
    {/if}
  </nav>
</header>

<style lang="postcss">
  @reference "../styles/base.css";

  .menu > a {
    @apply block px-4 py-3 hover:bg-zinc-700;
    @apply sm:inline-block sm:content-center;
  }

  a {
    @apply hover:text-white;
  }
</style>
