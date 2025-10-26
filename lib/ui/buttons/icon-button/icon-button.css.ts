export default /* css */ `
:host {
  --icon-size: var(--ui-icon-button-icon-size, calc(var(--ui-sys-unit) * 24));
  --icon-opacity: var(--ui-icon-button-icon-opacity, 1);
  --icon-color: var(--ui-icon-button-icon-color, var(--ui-sys-color-on-surface-variant));

  --ui-icon-button-container-opacity: 1;
  --ui-icon-button-container-height: calc(var(--ui-sys-unit) * 40);
  --ui-icon-button-container-width: calc(var(--ui-sys-unit) * 40);
  --ui-icon-button-container-width: var(--ui-icon-button-container-height);
  --ui-icon-button-container-shape: var(--ui-sys-shape-corner-full);

  --ui-icon-button-outline-width: calc(var(--ui-sys-unit) * 1);
  --ui-icon-button-outline-color: var(--ui-sys-color-outline);

  --button-pressed-state-layer-color: var(--ui-icon-button-pressed-state-layer-color, var(--ui-sys-color-primary));
  --button-pressed-state-layer-opacity: var(--ui-icon-button-pressed-state-layer-opacity, var(--ui-sys-state-pressed-state-layer-opacity));

  --button-hover-state-layer-color: var(--ui-icon-button-hover-state-layer-color, var(--ui-sys-color-primary));
  --button-hover-state-layer-opacity: var(--ui-icon-button-hover-state-layer-opacity, var(--ui-sys-state-hover-state-layer-opacity));

  --button-focus-ring-indicator-color: var(--ui-button-focus-ring-indicator-color, var(--ui-sys-color-secondary));
  --button-focus-ring-indicator-thickness: var(--ui-button-focus-ring-indicator-thickness, var(--ui-sys-state-focus-indicator-thickness));
  --button-focus-ring-outline-offset: var(--ui-button-focus-ring-outline-offset, var(--ui-sys-state-focus-indicator-outer-offset));
}

ui-ripple {
  --ui-ripple-pressed-color: var(--button-pressed-state-layer-color);
  --ui-ripple-pressed-opacity: var(--button-pressed-state-layer-opacity);
  --ui-ripple-hover-color: var(--button-hover-state-layer-color);
  --ui-ripple-hover-opacity: var(--button-hover-state-layer-opacity);
}

::slotted(ui-icon) {
  --ui-icon-color: var(--icon-color);
  --ui-icon-opacity: var(--icon-opacity);
}

ui-base-button {
  --ui-button-container-shape: var(--ui-icon-button-container-shape);
  --ui-button-container-width: var(--ui-icon-button-container-width);
  --ui-button-container-height: var(--ui-icon-button-container-height);
  --ui-button-container-padding-top: 0;
  --ui-button-container-padding-right: 0;
  --ui-button-container-padding-bottom: 0;
  --ui-button-container-padding-left: 0;
}

.ui-icon-button--variant-filled {
  --ui-icon-button-container-color: var(--ui-sys-color-primary);
  --ui-icon-button-icon-color: var(--ui-sys-color-on-primary);

  --button-pressed-state-layer-color: var(--ui-sys-color-on-primary);
  --button-hover-state-layer-color: var(--ui-sys-color-on-primary);

  &.ui-icon-button--is-disabled {
    --ui-icon-button-container-color: var(--ui-sys-color-on-surface);
    --ui-icon-button-icon-color: var(--ui-sys-color-on-surface);
  }
}

.ui-icon-button--variant-tonal {
  --ui-icon-button-container-color: var(--ui-sys-color-secondary-container);
  --ui-icon-button-icon-color: var(--ui-sys-color-on-secondary-container);

  --button-pressed-state-layer-color: var(--ui-sys-color-on-secondary-container);
  --button-hover-state-layer-color: var(--ui-sys-color-on-secondary-container);

  &.ui-icon-button--is-disabled {
    --ui-icon-button-container-color: var(--ui-sys-color-on-surface);
    --ui-icon-button-icon-color: var(--ui-sys-color-on-surface);
  }
}

.ui-icon-button--variant-outlined {
  --ui-icon-button-icon-color: var(--ui-sys-color-on-surface-variant);

  border: var(--ui-icon-button-outline-width) solid
    hsl(
      var(--ui-icon-button-outline-color),
      var(--ui-icon-button-container-opacity)
    );


  &.ui-icon-button--is-disabled {
    --ui-icon-button-icon-color: var(--ui-sys-color-on-surface);
    --ui-icon-outline-color: var(--ui-sys-color-on-surface);
  }
}

.ui-icon-button--variant-standard {
  --ui-icon-button-container-color: transparent;
  --ui-icon-button-icon-color: var(--ui-sys-color-on-surface-variant);

  &.ui-icon-button--is-disabled {
    --ui-icon-button-icon-color: var(--ui-sys-color-on-surface);
  }
}

.ui-icon-button--is-disabled {
  --ui-icon-button-container-opacity: 0.12;
  --ui-icon-button-icon-opacity: 0.38;

  cursor: unset;

  &.ui-sys-state-layer:before {
    display: none;
  }
}
`
