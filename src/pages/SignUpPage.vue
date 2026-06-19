<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="row items-center justify-center bg-grey-1">
        <q-card class="auth-card" flat bordered>
          <q-card-section>
            <div class="text-h5 text-weight-bold text-center">Crear cuenta</div>
            <div class="text-subtitle2 text-grey-7 text-center q-mt-xs">Completa tus datos</div>
          </q-card-section>

          <q-card-section>
            <q-form @submit.prevent="onSubmit">
              <div class="row q-col-gutter-sm">
                <div class="col-12 col-sm-6">
                  <q-input
                    v-model="form.firstName"
                    label="Nombre"
                    outlined
                    dense
                    :rules="[(val) => !!val || 'El nombre es obligatorio']"
                  />
                </div>
                <div class="col-12 col-sm-6">
                  <q-input
                    v-model="form.lastName"
                    label="Apellido"
                    outlined
                    dense
                    :rules="[(val) => !!val || 'El apellido es obligatorio']"
                  />
                </div>
              </div>

              <q-input
                v-model="form.email"
                type="email"
                label="Correo electrónico"
                outlined
                dense
                class="q-mt-sm"
                :rules="[(val) => !!val || 'El correo es obligatorio']"
              />

              <q-input
                v-model="form.password"
                :type="isPasswordHidden ? 'password' : 'text'"
                label="Contraseña"
                outlined
                dense
                class="q-mt-sm"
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

              <q-input
                v-model="form.dateOfBirth"
                type="date"
                label="Fecha de nacimiento"
                outlined
                dense
                class="q-mt-sm"
                :rules="[(val) => !!val || 'La fecha es obligatoria']"
              />

              <q-input v-model="form.country" label="País" outlined dense class="q-mt-sm" />
              <q-input v-model="form.address" label="Dirección" outlined dense class="q-mt-sm" />

              <q-select
                v-model="form.type"
                :options="typeOptions"
                label="Tipo de usuario"
                outlined
                dense
                class="q-mt-sm"
                emit-value
                map-options
              />

              <q-btn
                type="submit"
                color="primary"
                class="full-width q-mt-md"
                :loading="loading"
                label="Registrarme"
              />
            </q-form>
          </q-card-section>

          <q-card-actions align="center">
            <span class="text-caption text-grey-7">¿Ya tienes una cuenta?</span>
            <q-btn flat color="primary" label="Inicia sesión" to="/signin" />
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

const router = useRouter()
const $q = useQuasar()

const form = reactive({
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  password: '',
  country: '',
  address: '',
  type: 'U',
})

const typeOptions = [
  { label: 'Usuario', value: 'U' },
  { label: 'Administrador', value: 'A' },
]

const loading = ref(false)
const isPasswordHidden = ref(true)

async function onSubmit() {
  loading.value = true

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5072'}/api/User/signup`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          dateOfBirth: form.dateOfBirth,
          email: form.email,
          password: form.password,
          country: form.country,
          address: form.address,
          type: form.type,
        }),
      },
    )

    if (!response.ok) {
      throw new Error('No se pudo crear la cuenta')
    }

    $q.notify({
      type: 'positive',
      message: 'Cuenta creada correctamente',
      position: 'top-right',
    })

    router.push('/signin')
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: error.message || 'No se pudo registrar',
      position: 'top-right',
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-card {
  width: min(100%, 520px);
}
</style>
