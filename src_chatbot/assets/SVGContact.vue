<script setup>
defineProps({
  color: String,
});
</script>
<template>
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 4h14v10H9l-4 3v-3H3z" :stroke="color" stroke-width="1.6" stroke-linejoin="round" />
  </svg>
</template>
