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
    <rect x="16" y="26" width="32" height="30" rx="6"/><path d="M26 26v-8h12v8M28 18v-8h8v8M48 10h0M54 6h0M54 14h0M16 40h32"/>
  </svg>
</template>
