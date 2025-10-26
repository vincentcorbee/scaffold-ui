import { defineComponent } from '@digitalbranch/app'

import { uiBaseButton } from '../base-button/base-button'
import { uiRipple } from '../../ripple/ripple'

import template from './button.html'
import css from './button.css'

export const uiButton = defineComponent({
  name: 'ui-button',
  props: ['type',
    { name: 'disabled', type: 'boolean' },
    { name: 'variant', type: 'string', default: 'filled' },
    'to', 'href', 'target'
  ],
  components: {
    uiRipple,
    uiBaseButton
  },
  template,
  css,
  formAssociated: true,
  delegatesFocus: false,
  listeners: {
    ready() {
      const { $node, to, href } = this

      $node.setAttribute('role', to || href ? 'link' : 'button')

      this.$addEventListener($node, 'focus', this.handleFocus.bind(this))
    },
    beforeDestroy() {
      this.$removeEventListener(this.$node, 'focus', this.handleFocus.bind(this))
    },
  },
  methods: {
    handleFocus() {
      this.$refs.button?.focus()
    },
  },
  computed: {
    buttonClasses() {
      return [
        `ui-button--variant-${this.variant}`,
        this.disabled && 'ui-icon-button--is-disabled'
      ]
    },
  },
})
