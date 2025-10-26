import { AttributeChanged, defineComponent } from '@digitalbranch/app'

import css from './focus-ring.css'

export const uiFocusRing = defineComponent({
  name: 'ui-focus-ring',
  props: [{ name: 'visible', type: 'boolean' }],
  data(): any {
    return {
      visible: false,
    }
  },
  css,
  listeners: {
    ready() {
      this.setVisibility(this.visible)
    },
    attributeChanged(e: AttributeChanged) {
      const { name, value } = e

      if (name === 'visible') {
        this.setVisibility(value !== null)
      }
    },
  },
  methods: {
    setVisibility(state: boolean) {
      this.$node.setAttribute('aria-hidden', state ? 'false' : 'true')
    },
  },
})
