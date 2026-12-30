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
    <path d="M10 26h44l-5 30H15zM20 26l8-16M44 26L36 10M25 35v12M32 35v12M39 35v12"/>
  </svg>
</template>
