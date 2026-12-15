# Component API

Import `chroma-crucible-ui` in a bundled environment, or load the root [`index.js`](../index.js) in a plain browser to register all six controls. For one control, load its top-level entry such as [`dial/index.js`](../dial/index.js), or import the corresponding package subpath. Entries register their tag automatically; the exported `register()` helper is idempotent.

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
### Firing bench mechanics

The switch, gauge, fold, tabs, and notice share a damped numerical integrator but retain separate state and authored surfaces. The toggle opens a pair of blast shutters; the gauge tilts and damps its free surface on changes; the fold rotates a left and a right lens leaf; the selected tab seats and spills reflected pigment onto its tray; and dismissed notices leave a short non-interactive cooling trace after the accessible element hides. The dial has its own gesture-driven optics and local relief across fifteen facets. Springs snap directly to final states when reduced motion is enabled.

## Choose the correct event for the job

When driving a preview swatch, read `crucible-input` from a Refraction Dial and use `event.detail.value` to update inexpensive display state. Save preferences only on `crucible-change`, which indicates a committed user edit. An app that saves on every input may perform unnecessary work and may persist a value that the user later cancels. Setting a component's property is the right way to initialize or restore app state; do not expect it to dispatch a user event.

```js
import 'chroma-crucible-ui/dial';

const dial = document.querySelector('crucible-dial');
dial.addEventListener('crucible-input', ({ detail }) => {
  document.querySelector('#shade-preview').textContent = String(detail.value);
});
dial.addEventListener('crucible-change', ({ detail }) => {
  document.querySelector('#saved-shade').textContent = String(detail.value);
});
```

The two output targets should exist in the consumer HTML. For a framework, subscribe after the element mounts and remove listeners when that instance is removed. A notice is a separate element: pass text with `show(message)`, and have the consumer decide whether dismissing it resets application state.
