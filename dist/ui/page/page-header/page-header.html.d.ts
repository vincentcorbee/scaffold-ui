declare const _default: "\n<div\n  class=\"ui-page-header\"\n  *bind:class=\"[\n    hasTabs && 'ui-page-header--has-tabs',\n  ]\"\n>\n  <div className=\"ui-page-header__container\"><slot></slot></div>\n  <slot name=\"divider\"></slot>\n  <div class=\"ui-page-header__tabs\"><slot name=\"tabs\"></slot></div>\n</div>\n";
export default _default;
