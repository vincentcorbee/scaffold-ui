export default /*html*/ `
<ui-base-button
  class="ui-button"
  *bind:class="buttonClasses"
  *bind:type="type"
  *bind:disabled="disabled ? true : null"
  *bind:href="href"
  *bind:to="to"
  *bind:target="target"
  *ref="button"
>
  <ui-ripple slot="ripple"></ui-ripple>

  <slot name="icon-start" slot="icon-start"></slot>

  <slot name="icon-end" slot="icon-end"></slot>

  <slot></slot>
</ui-base-button>`;
