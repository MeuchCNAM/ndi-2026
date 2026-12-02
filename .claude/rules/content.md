---
paths:
  - 'app/**/_content/**'
---

# Page content

- One file per section, named after the section (`faq.ts` for
  `_sections/faq.tsx`). The type lives next to the data.
- Plain typed data only: no JSX, no class names, no colours. If an item needs
  a visual variant, store a key (`tone: 'warning'`) and map it to classes in
  the section.
- Images referenced here live in `public/img/<section>/`.
- UI copy is in French unless the subject says otherwise (D-005): write it as
  a person would, not as a placeholder.
