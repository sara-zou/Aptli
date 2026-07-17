<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'noindex, nofollow' }
  ]
})

</script>

<template>
  <UApp>
    <UHeader>

      <template #right>
        <UColorModeButton />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

  </UApp>
</template>
