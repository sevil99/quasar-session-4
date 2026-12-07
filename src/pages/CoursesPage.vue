<script setup>
const courses = [
  { id: 1, title: 'Основы JavaScript', category: 'Программирование' },
  { id: 2, title: 'Введение в Vue', category: 'Программирование' },
  { id: 3, title: 'Основы дизайна интерфейсов', category: 'Дизайн' },
  { id: 4, title: 'Типографика', category: 'Дизайн' },
  { id: 5, title: 'Основы анализа данных', category: 'Данные' },
  { id: 6, title: 'SQL для начинающих', category: 'Данные' },
]
</script>

<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Курсы ({{ courses.length }})</h1>

      <div class="row q-col-gutter-md">
        <div v-for="course in courses" :key="course.id" class="col-12 col-sm-6 col-md-4">
          <q-card flat bordered class="fit">
            <q-card-section>
              <div class="text-subtitle1">{{ course.title }}</div>
              <div class="text-caption text-grey-7">{{ course.category }}</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>
