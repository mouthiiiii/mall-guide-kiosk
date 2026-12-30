<script setup>
defineProps({
  color: String,
});
</script>
<template>
  <svg
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    :stroke="color"
    stroke-width="2.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M22 8L8 16l6 14 6-3v29h24V27l6 3 6-14-14-8c-2 8-18 8-20 0z"/>
  </svg>
</template>
