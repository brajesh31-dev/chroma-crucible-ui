// Umbrella: use a subpath or a component package when you only need one control.
import { CrucibleSwitch } from './switch/index.js';
export { CrucibleSwitch };
import { CrucibleGauge } from './gauge/index.js';
export { CrucibleGauge };
import { CrucibleDial } from './dial/index.js';
export { CrucibleDial };
import { CrucibleFold } from './fold/index.js';
export { CrucibleFold };
import { CrucibleTabs } from './tabs/index.js';
export { CrucibleTabs };
import { CrucibleNotice } from './notice/index.js';
export { CrucibleNotice };
export { clamp, tabIndexFor, stepOptic, opticGesture } from './shared/runtime.js';
export const components = { 'crucible-switch':CrucibleSwitch, 'crucible-gauge':CrucibleGauge, 'crucible-dial':CrucibleDial, 'crucible-fold':CrucibleFold, 'crucible-tabs':CrucibleTabs, 'crucible-notice':CrucibleNotice };
export function register(registry=globalThis.customElements){if(!registry)return;for(const [name,definition] of Object.entries(components)){if(!registry.get(name))registry.define(name,definition);}}
register();
