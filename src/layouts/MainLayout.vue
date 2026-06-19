<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>Shopping App</q-toolbar-title>

        <q-space />

        <q-btn v-if="authStore.isAuthenticated" flat label="Cerrar sesión" @click="logout" />
        <q-btn v-else flat label="Iniciar sesión" to="/signin" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header>Menú</q-item-label>
        <q-item clickable v-ripple to="/">
          <q-item-section avatar><q-icon name="home" /></q-item-section>
          <q-item-section>Inicio</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/products">
          <q-item-section avatar><q-icon name="shopping_bag" /></q-item-section>
          <q-item-section>Productos</q-item-section>
        </q-item>
        <q-item clickable v-ripple to="/second">
          <q-item-section avatar><q-icon name="widgets" /></q-item-section>
          <q-item-section>Otra vista</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function logout() {
  authStore.logout()
  router.push('/signin')
}
</script>
