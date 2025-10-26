export default /* css */ `
:host {
  --padding-left: var(--ui-card-content-padding-left, calc(var(--ui-sys-unit) * 16));
  --padding-right: var(--ui-card-content-padding-right, calc(var(--ui-sys-unit) * 16));
  --padding-top: var(--ui-card-content-padding-top, calc(var(--ui-sys-unit) * 16));
  --padding-bottom: var(--ui-card-content-padding-bottom, calc(var(--ui-sys-unit) * 16));
}

.ui-card-content {
  padding-left: var(--padding-left);
  padding-right: var(--padding-right);
  padding-top: var(--padding-top);
  padding-bottom: var(--padding-bottom);
  height: 100%;
}`
