export default /* css */ `

:host {
  --size: var(--ui-icon-size, calc(var(--ui-sys-unit) * 24));
  --color: var(--ui-icon-color, var(--ui-sys-color-primary));
  --opacity: var(--ui-icon-opacity, 1);
  --fill: var(--ui-icon-fill, 1);

  width: var(--size);
  height: var(--size);
  overflow: hidden;
  display: block;
}

.loading {
  visibility: hidden;
}

.material-symbols-outlined {
  font-family: 'Material Symbols Outlined';
  font-weight: normal;
  font-style: normal;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  -webkit-font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;

  font-variation-settings:
  'FILL' var(--fill),
  'wght' 400,
  'GRAD' 0,
  'opsz' 24;

  color: hsl(var(--color), var(--opacity));
  font-size: var(--size);
  height: 100%;
  width: 100%;
}

.material-symbols-outlined {
}

:host([fill="0"]) {
  --ui-icon-fill: 0;
}
`
