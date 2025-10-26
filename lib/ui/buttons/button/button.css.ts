export default /* css */ `
:host {
  --label-font: var(--ui-button-label-font, var(--ui-sys-typescale-label-large-font-family-name));
  --ui-button-label-color: var(--ui-sys-color-primary);
  --ui-button-label-size: var(--ui-sys-typescale-label-large-font-size);
  --ui-button-label-weight: var(--ui-sys-typescale-label-large-font-weight);
  --ui-button-label-line-height: var(
    --ui-sys-typescale-label-large-line-height
  );
  --ui-button-label-tracking: var(
    --ui-sys-typescale-label-large-letter-spacing
  );
  --ui-button-label-opacity: 1;
  --ui-button-label-disabled-opacity: 1;
  --ui-button-label-disabled-color: var(--ui-sys-color-on-surface);

  --ui-button-container-height: calc(var(--ui-sys-unit) * 40);
  --ui-button-container-width: auto;
  --ui-button-container-shape: var(--ui-sys-shape-corner-full);
  --ui-button-container-color: transparent;
  --ui-button-container-padding-left: calc(var(--ui-sys-unit) * 24);
  --ui-button-container-padding-right: calc(var(--ui-sys-unit) * 24);
  --ui-button-container-padding-top: 0;
  --ui-button-container-padding-bottom: 0;
  --ui-button-container-disabled-opacity: 1;
  --ui-button-container-opacity: 1;

  --ui-button-icon-left-margin: calc(var(--ui-sys-unit) * 8);
  --ui-button-icon-size: calc(var(--ui-sys-unit) * 18);
  --ui-button-icon-disabled-opacity: 1;
  --ui-button-icon-color: var(--ui-sys-color-primary);
  --ui-button-icon-opacity: 1;
  --ui-button-icon-disabled-color: var(--ui-sys-color-on-surface);

  --ui-button-pressed-state-layer-color: var(--ui-sys-color-primary);
  --ui-button-pressed-state-layer-opacity: var(
    --ui-sys-state-pressed-state-layer-opacity
  );
  --ui-button-hover-state-layer-color: var(--ui-sys-color-primary);
  --ui-button-hover-state-layer-opacity: var(
    --ui-sys-state-hover-state-layer-opacity
  );

  --ui-button-outline-color: var(--ui-sys-color-outline);
  --ui-button-outline-opacity: 0;
  --ui-button-outline-disabled-color: var(--ui-sys-color-on-surface);
  --ui-button-outline-disabled-opacity: 0;
  --ui-button-outline-width: 0;
}

ui-ripple {
  --ui-ripple-pressed-color: var(--ui-button-pressed-state-layer-color);
  --ui-ripple-pressed-opacity: var(--ui-button-pressed-state-layer-opacity);
  --ui-ripple-hover-color: var(--ui-button-hover-state-layer-color);
  --ui-ripple-hover-opacity: var(--ui-button-hover-state-layer-opacity);
}

.ui-button-content {
  display: flex;
  align-items: center;
  width: 100%;

  > *:not(:first-child) {
    margin-left: var(--ui-button-icon-left-margin);
  }

  .ui-button-content__body {
    display: inherit;
    align-items: inherit;
    width: inherit;
    justify-content: inherit;
  }
}

.ui-button--variant-filled {
  --ui-button-container-color: var(--ui-sys-color-primary);
  --ui-button-label-color: var(--ui-sys-color-on-primary);
  --ui-button-icon-color: var(--ui-sys-color-on-primary);

  --ui-button-pressed-state-layer-color: var(--ui-sys-color-on-primary);
  --ui-button-hover-state-layer-color: var(--ui-sys-color-on-surface);

  border: none;

  &:hover {
    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level1-shadow);
    }
  }

  &.ui-button--is-pressed {
    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level0-shadow);
    }
  }

  &.ui-button--is-disabled {
    --ui-button-container-color: var(--ui-sys-color-on-surface);
    --ui-button-container-disabled-opacity: 0.12;
    --ui-button-label-disabled-opacity: 0.38;
    --ui-button-label-disabled-color: var(--ui-sys-color-on-surface);
    --ui-button-icon-disabled-color: var(--ui-sys-color-on-surface);

    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level0-shadow);
    }
  }
}

.ui-button--variant-tonal {
  --ui-button-container-color: var(--ui-sys-color-secondary-container);
  --ui-button-icon-color: var(--ui-sys-color-on-secondary-container);

  --ui-button-pressed-state-layer-color: var(--ui-sys-color-on-secondary-container);
  --ui-button-hover-state-layer-color: var(--ui-sys-color-on-secondary-container);

  &:hover {
    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level1-shadow);
    }
  }

  &.ui-button--is-pressed {
    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level0-shadow);
    }
  }

  &.ui-button--is-disabled {
    --ui-button-container-color: var(--ui-sys-color-on-surface);
    --ui-button-container-disabled-opacity: 0.12;
    --ui-button-label-disabled-opacity: 0.38;
    --ui-button-label-disabled-color: var(--ui-sys-color-on-surface);
    --ui-button-icon-disabled-color: var(--ui-sys-color-on-surface);

    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level0-shadow);
    }
  }
}

.ui-button--variant-elevated {
  --ui-button-container-color: var(--ui-sys-color-surface-container-low);

  &.ui-sys-elevation-layer:after {
    --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level1-shadow);
  }

  &:focus,
  &:hover {
    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level2-shadow);
    }
  }

  &.ui-button--is-disabled {
    --ui-button-container-color: var(--ui-sys-color-on-surface);
    --ui-button-container-disabled-opacity: 0.12;
    --ui-button-label-disabled-opacity: 0.38;
    --ui-button-label-disabled-color: var(--ui-sys-color-on-surface);
    --ui-button-icon-disabled-color: var(--ui-sys-color-on-surface);

    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level0-shadow);
    }
  }

  &.ui-button--is-pressed {
    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level1-shadow);
    }
  }
}

.ui-button--variant-outlined {
  --ui-button-outline-width: calc(var(--ui-sys-unit) * 1);
  --ui-button-outline-opacity: 1;
  --ui-button-outline-disabled-opacity: 0.12;

  --ui-button-pressed-state-layer-color: var(--ui-sys-color-primary);
  --ui-button-hover-state-layer-color: var(--ui-sys-color-primary);

  &.ui-button--is-disabled {
    --ui-button-container-color: var(--ui-sys-color-on-surface);
    --ui-button-container-disabled-opacity: 0.12;
    --ui-button-label-disabled-opacity: 0.38;
    --ui-button-label-disabled-color: var(--ui-sys-color-on-surface);
    --ui-button-icon-disabled-color: var(--ui-sys-color-on-surface);

    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level0-shadow);
    }
  }
}

.ui-button--variant-text {
  --ui-button-pressed-state-layer-color: var(--ui-sys-color-primary);
  --ui-button-hover-state-layer-color: var(--ui-sys-color-on-surface);

  &.ui-button--is-disabled {
    --ui-button-container-disabled-opacity: 0.12;
    --ui-button-label-disabled-opacity: 0.38;
    --ui-button-label-disabled-color: var(--ui-sys-color-on-surface);
    --ui-button-icon-disabled-color: var(--ui-sys-color-on-surface);

    &.ui-sys-elevation-layer:after {
      --ui-sys-elevation-layer-shadow: var(--ui-sys-elevation-level0-shadow);
    }
  }
}

.ui-button--is-disabled {
  --ui-button-container-color: var(--ui-button-container-disabled-color);
  --ui-button-container-opacity: var(--ui-button-container-disabled-opacity);
  --ui-button-label-color: var(--ui-button-label-disabled-color);
  --ui-button-icon-color: var(--ui-button-icon-disabled-color);
  --ui-button-icon-opacity: var(--ui-button-icon-disabled-opacity);
  --ui-button-label-opacity: var(--ui-button-label-disabled-opacity);
  --ui-button-outline-color: var(--ui-button-outline-disabled-color);
  --ui-button-outline-opacity: var(--ui-button-outline-disabled-opacity);

  cursor: unset;
}
`;
