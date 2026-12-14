# Terracotta Spindle architecture

Each tool owns its own browser state in a standalone module with no runtime dependencies. The umbrella is an import list. The main gallery uses the same three modules as the isolated routes.

~~~mermaid
flowchart LR
  K[Native reorder or add/remove] --> C[Commit ordered thread IDs]
  D[Captured drag] --> P[Preview a drop position]
  P -->|release| C
  P -->|cancel| R[Restore committed order]
  C --> O[Update woven band and emit public event]
  C --> A[Shuttle travel and settle]
  W[Warp pitch input] --> B[Recalculate visible lines]
  T[Stencil repeat choice] --> M[Draw block, offset or mirrored tiles]
~~~

Thread IDs remain independent of display colors, so duplicate colors do not collapse separate rows. The warp and repeat tools are not coupled to that list unless the host chooses to synchronize them. Reduced motion preserves the exact resulting order and geometry.
