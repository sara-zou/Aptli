<script setup>
import { ref, computed } from 'vue'
import { mockItems } from '../composables/mockdata'
import { fuzzySearch } from '../composables/fuzzySearch'

const query = ref('')
const { search } = fuzzySearch(mockItems, ['name', 'type'])

const results = computed(() => search(query.value))
</script>

<template>
  <div>
    <input v-model="query" placeholder="try 'Roterdam' or 'crain'" />
    <ul>
      <li v-for="r in results" :key="r.item.id">
        {{ r.item.type }} — {{ r.item.name }}
        <span v-if="r.score !== undefined"> (score: {{ r.score.toFixed(2) }})</span>
      </li>
    </ul>
  </div>
</template>