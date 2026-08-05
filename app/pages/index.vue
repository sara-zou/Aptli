<script setup lang="ts">
import { onMounted, ref } from "vue";
import AppLogo from "../components/AppLogo.vue";

onMounted( () => {
  console.log("hello")
  horses.value = "morse"
})

const horses = ref("horse")

</script>

<template>
  <div>
    hello
    <AppLogo />
    testing

    <span>
      {{ horses }}
    </span>
  </div>
</template>
