<script setup lang="ts">
import AppLogo from "../components/AppLogo.vue";
import search from "../components/Search.vue";

onMounted( () => {
  console.log("hello")
  horses.value = "morse"
})

const horses = ref("horse")

</script>

<template>
  <div>
    Hello this is a testing environment
    <br />

    <UButton @click="$router.push('/auth/login')"
      label="login" 
        color="secondary" 
        variant="outline">Login</UButton>
    <br />
    fuzzy search
    <search />
    <br />
    Here is an injection from <a href="https://test.aptli.io/" style="text-decoration: underline;">Aptli</a>

    <iframe src="https://test.aptli.io/portal/qa-test-utility-portal"
  title="Main application"
  style="width: 100%; min-height: 900px; border: 0;"
  loading="lazy"></iframe>

    <span>
      {{ horses }}
    </span>
  </div>
</template>
