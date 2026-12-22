<script setup>
import { onMounted, ref } from "vue";

const status = ref("Checking backend...");

onMounted(async () => {
  try {
    const response = await fetch("http://localhost:8080/api/health");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    status.value = data.msg;
  } catch (error) {
    status.value = "Could not connect to the backend";
    console.error(error);
  }
});
</script>

<template>
  <main>
    <h1>Aesthetic Vibes</h1>
    <p>Backend status: {{ status }}</p>
  </main>
</template>
