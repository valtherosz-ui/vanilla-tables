# Svelte Wrapper Demo

Minimal **Vite + Svelte 5** app that wraps `vanilla-tables` in a `VanillaTable.svelte` component.

Lifecycle mapping:

| Svelte hook | Vanilla Tables call                       |
| ----------- | ----------------------------------------- |
| `onMount`   | `createVanillaTable(root, data, options)` |
| `$effect`   | `instance.setData(data)`                  |
| `onDestroy` | `instance.destroy()`                      |

## Run

The demo consumes the library via a local file dependency (`"vanilla-tables": "file:../.."`), so build the library first from the **repository root**:

```bash
npm install
npm run build
```

Then, from this folder:

```bash
npm install
npm run dev
```

Open the printed local URL.
