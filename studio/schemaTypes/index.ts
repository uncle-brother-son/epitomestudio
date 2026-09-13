import { home } from './home'
import { studio } from './studio'
import { studioLanding } from './studioLanding'
import { equipment, equipmentItem } from './equipment'
import { production } from './production'
import { contact } from './contact'
import { legal } from './legal'
import { global } from './global'
import { portableText } from './portableText'
import { category } from './category'
import { card } from './card'

export const schemaTypes = [
  // Singleton pages
  home,
  studioLanding,
  equipment,
  production,
  contact,
  global,
  // Multi-page collections
  studio,
  category,
  equipmentItem,
  legal,
  // Portable text
  portableText,
  // Objects
  card,
]
