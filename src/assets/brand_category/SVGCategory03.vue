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
    <circle cx="32" cy="26" r="15"/><path d="M26 25h0M38 25h0M27 32c3 3 7 3 10 0M32 11c0-5 6-5 5-1M18 56c0-20 28-20 28 0"/>
  </svg>
</template>
