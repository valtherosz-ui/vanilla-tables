<script>
    import VanillaTable from './VanillaTable.svelte';

    let data = $state([
        { id: 1, name: 'Alice', score: 90 },
        { id: 2, name: 'Bob', score: 85 },
        { id: 3, name: 'Charlie', score: 95 }
    ]);

    const options = { pageSize: 5, searchable: true };

    function addRow() {
        const nextId = data.length + 1;
        data = [...data, { id: nextId, name: `User ${nextId}`, score: Math.floor(Math.random() * 100) }];
    }
</script>

<main>
    <h1>Svelte Wrapper Demo</h1>
    <p>This demo uses a minimal Svelte 5 component to integrate Vanilla Tables.</p>
    <button onclick={addRow}>Add Random Row</button>
    <hr />
    <VanillaTable {data} {options} />
</main>

<style>
    main {
        font-family: sans-serif;
        padding: 20px;
    }
    button {
        margin-bottom: 10px;
        padding: 8px 16px;
        cursor: pointer;
    }
</style>
