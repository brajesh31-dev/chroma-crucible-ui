# Accessibility and motion

Native buttons, range inputs and disclosures keep familiar browser keyboard and touch behavior. Use a meaningful caption for each switch or pass a label if the visible words are insufficient. Label progress controls to identify the process. The visual percentages supplement, not replace, the underlying range and progress semantics.

Prism Tabs uses the ARIA tabs pattern with roving focus and labelled panels. Cast Notice preserves focus when it appears and returns to the trigger when dismissed from the notice, if the trigger still exists. The notice is announced through a polite live region and never auto-dismisses.

Animations and transitions are removed when the browser reports reduced-motion preference. Firing glass and reflected color are decorative; no feature requires perceiving the animation or color alone. Verify theme token contrast when customizing and run the browser smoke harness with `dist/browser-smoke.html`. These decisions do not claim full WCAG conformance.