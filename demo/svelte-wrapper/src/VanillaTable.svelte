<script>
    import { onMount, onDestroy } from 'svelte';
    import { createVanillaTable } from 'vanilla-tables';

    let { data = [], options = {} } = $props();

    let root = $state();
    let instance = null;

    // Mount
    onMount(() => {
        if (root) instance = createVanillaTable(root, data, options);
    });

    // Update
    $effect(() => {
        void data;
        if (instance) instance.setData(data);
    });

    // Destroy
    onDestroy(() => {
        instance?.destroy();
        instance = null;
    });
</script>

<div bind:this={root}></div>
