import { createRouter, createWebHistory } from 'vue-router'
import CharacterPage from '../pages/CharacterPage.vue'
import CharacterStatsPage from '../pages/CharacterStatsPage.vue'
import SpellPage from '../pages/SpellPage.vue'
import ItemsPage from '../pages/ItemsPage.vue'
import CharacterNotesPage from '../pages/CharacterNotesPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/character'
  },
  {
    path: '/character',
    name: 'Character',
    component: CharacterPage
  },
  {
    path: '/character-stats',
    name: 'CharacterStats',
    component: CharacterStatsPage
  },
  {
    path: '/spells',
    name: 'Spells',
    component: SpellPage
  },
  {
    path: '/items',
    name: 'Items',
    component: ItemsPage
  },
  {
    path: '/character-notes',
    name: 'CharacterNotes',
    component: CharacterNotesPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
