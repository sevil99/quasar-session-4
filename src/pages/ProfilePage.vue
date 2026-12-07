<script setup>
import { ref } from 'vue'

const subscribed = ref(false)
const skills = ['HTML', 'JavaScript', 'Vue']

function toggleSubscription() {
  subscribed.value = !subscribed.value
}
</script>

<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Профиль</h1>

      <q-card flat bordered style="max-width: 360px">
        <q-card-section>
          <div class="text-h6">Ali</div>
          <div class="text-subtitle2 text-grey-7">Разработчик</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <div class="q-gutter-sm">
            <q-badge v-for="skill in skills" :key="skill" color="primary" :label="skill" />
          </div>
        </q-card-section>

        <q-separator />

        <q-card-actions>
          <q-btn
            :color="subscribed ? 'positive' : 'primary'"
            :icon="subscribed ? 'check' : 'person_add'"
            :label="subscribed ? 'Вы подписаны' : 'Подписаться'"
            no-caps
            @click="toggleSubscription"
          />
          <q-btn flat color="primary" label="Написать" no-caps />
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>
