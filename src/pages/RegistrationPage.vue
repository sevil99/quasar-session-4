<script setup>
import { ref, nextTick } from 'vue'

const formRef = ref(null)
const name = ref('')
const email = ref('')
const age = ref(null)
const agreed = ref(false)
const registration = ref(null)

const nameRules = [
  (val) => (val && val.trim().length >= 2) || 'Имя: минимум 2 символа',
]
const emailRules = [
  (val) => (val && val.includes('@') && val.includes('.')) || 'Почта должна содержать @ и точку',
]
const ageRules = [
  (val) =>
    (val !== null && val !== '' && val >= 18 && val <= 100) ||
    'Возраст: число от 18 до 100',
]

function onSubmit() {
  if (!agreed.value) return

  registration.value = {
    name: name.value.trim(),
    email: email.value.trim(),
    age: age.value,
  }
}

function onReset() {
  name.value = ''
  email.value = ''
  age.value = null
  agreed.value = false
  registration.value = null
  nextTick(() => formRef.value.resetValidation())
}
</script>

<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Регистрация</h1>

      <q-card flat bordered>
        <q-card-section>
          <q-form ref="formRef" novalidate @submit="onSubmit" @reset="onReset">
            <q-input v-model="name" label="Имя" outlined dense lazy-rules :rules="nameRules" />
            <q-input
              v-model="email"
              type="email"
              label="Почта"
              outlined
              dense
              lazy-rules
              :rules="emailRules"
            />
            <q-input
              v-model.number="age"
              type="number"
              label="Возраст"
              outlined
              dense
              lazy-rules
              :rules="ageRules"
            />
            <q-toggle v-model="agreed" label="Согласен с условиями" />

            <div class="q-gutter-sm q-mt-sm">
              <q-btn type="submit" color="primary" label="Отправить" :disable="!agreed" no-caps />
              <q-btn type="reset" flat label="Очистить" no-caps />
            </div>
          </q-form>
        </q-card-section>
      </q-card>

      <q-banner v-if="registration" rounded class="bg-green-2 text-green-10 q-mt-md">
        <div>Имя: {{ registration.name }}</div>
        <div>Почта: {{ registration.email }}</div>
        <div>Возраст: {{ registration.age }}</div>
      </q-banner>
    </div>
  </q-page>
</template>
