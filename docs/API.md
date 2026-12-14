# API

## Thread order

`<terracotta-threads>` exposes a defensive array of records from `value`, each with integer `id` and palette `color`. IDs stay stable across user reorders and uniquely identify even repeated colors. To replace the palette programmatically, assign `value` a list of color codes: clay, flax, olive, ink, chalk. Unknown codes are ignored and the list is capped at six. A programmatic replacement creates new IDs but does not emit.

Native user changes dispatch the bubbling, composed `terracotta-order-change` event. Its detail is `{operation, threads}`; the operation is add, remove, or reorder, and threads is a defensive snapshot. A canceled preview changes neither the records nor events. An empty list is supported. The visual is a sample, not a yarn or fabrication recommendation.

## Weave pitch and repeat stencil

`<terracotta-pitch>` reads/writes the integer warp line count 4–20, default 12. Emit `terracotta-pitch-change` only on real native input; the readout reports spacing in drawing units, not physical units.

`<terracotta-repeat>` accepts block, stagger, or mirror; default block. The native select emits `terracotta-repeat-change`, and programmatic writes do not. Both events have `detail.value`.
