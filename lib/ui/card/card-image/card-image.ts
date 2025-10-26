import { defineComponent } from '@digitalbranch/app'

import template from './card-image.html'
import css from './card-image.css'

export const uiCardImage = defineComponent({
  name: 'ui-card-image',
  props: [{ name: 'src', type: 'string', required: true }],
  template,
  css,
})
