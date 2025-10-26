export default /*html*/ `
<ui-focus-ring *bind:visible="hasFocus && showFocusRing ? '' : null"></ui-focus-ring>

<router-link
  class="ui-button"
  *if="to"
  *bind:to="to"
  *bind:type="type"
  *bind:disabled="disabled ? true : null"
  *bind:class="buttonClasses"
  *ref="button"
  @click="handleClick"
  @slotchange="handleSlotChange"
>
  <slot name="ripple"></slot>

  <div class="ui-button-content">
    <span class="ui-button-content__start-icon">
      <slot name="icon-start" />
    </span>

    <div class="ui-button-content__body">
      <slot></slot>
    </div>

    <span class="ui-button-content__end-icon">
      <slot name="icon-end"></slot>
    </span>
  </div>
</router-link>
<a
  class="ui-button"
  *if="href"
  *bind:class="buttonClasses"
  *bind:type="type"
  *bind:disabled="disabled ? '' : null"
  *ref="button"
  @click="handleClick"
  @slotchange="handleSlotChange"
  tabindex="-1"
  *bind:href="href"
  *bind:target="target"
>
  <slot name="ripple"></slot>

  <div class="ui-button-content">
    <span class="ui-button-content__start-icon">
      <slot name="icon-start"></slot>
    </span>

    <div class="ui-button-content__body">
      <slot></slot>
    </div>

    <span class="ui-button-content__end-icon">
      <slot name="icon-end"></slot>
    </span>
  </div>
</a>
<button
  class="ui-button"
  *if="!to && !href"
  *bind:class="buttonClasses"
  *bind:type="type"
  *bind:disabled="disabled ? '' : null"
  *ref="button"
  @click="handleClick"
  @slotchange="handleSlotChange"
  tabindex="-1"
>
  <slot name="ripple"></slot>

  <div class="ui-button-content">
    <span class="ui-button-content__start-icon">
      <slot name="icon-start"></slot>
    </span>

    <div class="ui-button-content__body">
      <slot></slot>
    </div>

    <span class="ui-button-content__end-icon">
      <slot name="icon-end"></slot>
    </span>
  </div>
</button>
`
