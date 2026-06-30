# Svelte Wrapper Guide

Vanilla Tables is framework-agnostic and integrates cleanly with **Svelte 5**. A complete runnable Vite + Svelte 5 example lives in [`../demo/svelte-wrapper/`](../demo/svelte-wrapper/).

## Lifecycle mapping

| Svelte hook | Vanilla Tables call                       |
| ----------- | ----------------------------------------- |
| `onMount`   | `createVanillaTable(root, data, options)` |
| `$effect`   | `instance.setData(data)`                  |
| `onDestroy` | `instance.destroy()`                      |

## Wrapper component

`VanillaTable.svelte` (Svelte 5 runes):

```svelte
<script>
    import { onMount, onDestroy } from 'svelte';
    import { createVanillaTable } from 'vanilla-tables';
    import 'vanilla-tables/styles';

    let { data = [], options = {} } = $props();

    let root = $state();
    let instance = null;

    onMount(() => {
        if (root) instance = createVanillaTable(root, data, options);
    });

    onDestroy(() => {
        instance?.destroy();
        instance = null;
    });

    $effect(() => {
        void data;
        if (instance) instance.setData(data);
    });
</script>

<div bind:this={root}></div>
```

## SSR

Vanilla Tables requires a DOM. Under SvelteKit (or any SSR setup), defer creation to the browser by importing the wrapper lazily inside `onMount`:

```js
onMount(() => {
    import('vanilla-tables').then(({ createVanillaTable }) => {
        // createVanillaTable(root, data, options)
    });
});
```

Or gate rendering with `{#if browser}` (`browser` from `$app/environment` in SvelteKit).

## Reactivity notes

- The `$effect` reads the `data` prop and forwards it to `instance.setData(data)`. Return a new array reference on change (Svelte reassigns, so `data = [...data, next]` triggers it).
- Treat `options` as **init-time** configuration. If `options` can change at runtime, recreate the instance when they change (same caveat as the React and Vue wrappers).
