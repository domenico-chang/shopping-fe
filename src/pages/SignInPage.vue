<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="row items-center justify-center bg-grey-1">
        <q-card class="auth-card" flat bordered>
          <q-card-section>
            <div class="text-h5 text-weight-bold text-center">Iniciar sesión</div>
            <div class="text-subtitle2 text-grey-7 text-center q-mt-xs">Accede a tu cuenta</div>
          </q-card-section>

          <q-card-section>
            <q-form @submit.prevent="onSubmit">
              <q-input
                v-model="form.email"
                type="email"
                label="Correo electrónico"
                outlined
                dense
                prepend-inner-icon="email"
                :rules="[(val) => !!val || 'El correo es obligatorio']"
              />

              <q-input
                v-model="form.password"
                :type="isPasswordHidden ? 'password' : 'text'"
                label="Contraseña"
                outlined
                dense
                class="q-mt-sm"
                prepend-inner-icon="lock"
                :rules="[(val) => !!val || 'La contraseña es obligatoria']"
              >
                <template #append>
                  <q-icon
                    :name="isPasswordHidden ? 'visibility_off' : 'visibility'"
                    class="cursor-pointer"
                    @click="isPasswordHidden = !isPasswordHidden"
                  />
                </template>
              </q-input>

              <q-btn
                type="submit"
                color="primary"
                class="full-width q-mt-md"
                :loading="loading"
                label="Ingresar"
              />
            </q-form>
          </q-card-section>

          <q-card-actions align="center">
            <span class="text-caption text-grey-7">¿No tienes una cuenta?</span>
            <q-btn flat color="primary" label="Regístrate" to="/signup" />
          </q-card-actions>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const $q = useQuasar()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
})

const loading = ref(false)
const isPasswordHidden = ref(true)

async function onSubmit() {
  loading.value = true

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5072'}/api/User/signin`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      },
    )

    if (!response.ok) {
      throw new Error('Credenciales inválidas')
    }

    const data = await response.json()
    authStore.setAuth(data)

    $q.notify({
      type: 'positive',
      message: 'Inicio de sesión correcto',
      position: 'top-right',
    })

    router.push('/')
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: error.message || 'No se pudo iniciar sesión',
      position: 'top-right',
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-card {
  width: min(100%, 430px);
}
</style>
