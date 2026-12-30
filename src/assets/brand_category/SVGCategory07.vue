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
    <rect x="8" y="12" width="48" height="32" rx="4"/><path d="M32 44v10M20 54h24"/>
  </svg>
</template>
