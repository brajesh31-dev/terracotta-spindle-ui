![Terracotta Spindle pattern plate with wrapped fiber and clay rail](docs/hero.svg)

# Terracotta Spindle UI

A dry clay and fiber workshop in three independent browser components. Compose a woven band in a chosen order, adjust the warp-line count, or proof a carved motif as a block, staggered, or mirrored repeat. The illustrations are original SVGs and the controls are native browser inputs.

[Live gallery](https://brajesh31-dev.github.io/terracotta-spindle-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release checks](RELEASE.md)

## Contents

- [Tools](#tools)
- [Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [Artwork notice](NOTICE)

## Tools

| Tool | Standalone entry | Independent package identity |
| --- | --- | --- |
| Thread order | [Source demo](thread-order/index.html) | `@brajesh31-dev/terracotta-spindle-ui-thread-order` |
| Weave pitch | [Source demo](weave-pitch/index.html) | `@brajesh31-dev/terracotta-spindle-ui-weave-pitch` |
| Repeat stencil | [Source demo](repeat-stencil/index.html) | `@brajesh31-dev/terracotta-spindle-ui-repeat-stencil` |

## Quickstart

Run `python3 -m http.server 8080` at the checkout root and open `http://localhost:8080/`. The composer accepts up to six threads, including duplicated colors with distinct IDs. Change the order using Up/Down buttons or drag the row handle. Releasing commits, while Escape or a cancelled touch returns to the saved order. Committing sweeps the shuttle and settles the cloth; reduced motion snaps the result.

```html
<script type="module" src="./thread-order/thread-order.js"></script>
<terracotta-threads></terracotta-threads>
```

In a local consumer you can install the result of `npm pack ./thread-order` offline. Local packing does not verify a hosted version. See [API](docs/API.md), [verification](docs/VERIFICATION.md), [accessibility](ACCESSIBILITY.md), and the [integration index](llms.txt).

## Install from GitHub Packages

Configure and authenticate the `@brajesh31-dev` GitHub Packages scope. Install one tool or the umbrella:

~~~sh
npm install @brajesh31-dev/terracotta-spindle-ui-thread-order
npm install @brajesh31-dev/terracotta-spindle-ui-weave-pitch
npm install @brajesh31-dev/terracotta-spindle-ui-repeat-stencil
~~~

The umbrella package is `@brajesh31-dev/terracotta-spindle-ui`. Import in the browser for registration. This is separate from public npm publication.

Original illustrations and code by Brajesh Kumar under the [MIT License](LICENSE).
