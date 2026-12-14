# Component API

Import `chroma-crucible-ui` (bundled environments) or load `src/index.js` as a module (plain browser). Each custom element registers automatically; `register()` is idempotent.

| Tag | Inputs | Functions and events |
| --- | --- | --- |
| `crucible-switch` | Boolean `checked`, Boolean `disabled`, optional `label`, default slot as caption | `checked` reflects Boolean state; user changes emit `crucible-change` with `{checked}`. |
| `crucible-gauge` | Numeric `value` from 0–100, `label` | Set `value` from app state. This informative control emits no events. |
| `crucible-dial` | Integer `value` 0–100, `label`, Boolean `disabled` | `crucible-input` streams edits and `crucible-change` commits an edit; `{value}`. |
| `crucible-fold` | Boolean `open`, default body slot, named `summary` slot | User toggles emit `crucible-change` with `{open}`. |
| `crucible-tabs` | Comma-separated `labels`, zero-based `active`, optional list `label`, named `panel-0`, `panel-1`, etc. | `active` reflects the index; Arrow Left/Right and Home/End select and focus. User changes emit `crucible-change` with `{active}`. |
| `crucible-notice` | Message passed as plain text | `show(message)`, `dismiss()`; dismissal emits `crucible-dismiss`. The notice persists until dismissed. |

Events bubble through Shadow DOM. Programmatically setting state does not synthesize a user interaction. HTML Boolean attributes are true when present, including `checked="false"`; use the DOM property to assign false.

Use CSS custom properties `--cc-ink`, `--cc-muted`, `--cc-surface`, `--cc-accent`, `--cc-hot` and `--cc-edge` on a component or ancestor.
### Refraction Dial optics

The pane is a touch and mouse shortcut to the native range; keyboard users can adjust the same value using the labelled input. The gesture moves the light source in two axes. Swipe velocity separates the reflected colors, while a damped spring returns the light to the selected value. A cancelled pointer gesture restores the value from before the gesture (and emits only a corrective input event when needed). The prism itself is decorative and does not add a tab stop. With reduced motion, the chosen color and light position update directly rather than interpolating.