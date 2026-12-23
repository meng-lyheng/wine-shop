<script setup>
defineProps({ eyebrow: { type: String, default: 'WINESHOP' }, title: String, description: String })
</script>
<template>
  <div class="mb-8">
    <p class="mb-2 text-xs font-bold uppercase tracking-[.25em] text-[#9b6a4c]">{{ eyebrow }}</p>
    <h1 class="font-serif text-3xl font-bold text-[#35151e] sm:text-4xl">{{ title }}</h1>
    <p v-if="description" class="mt-3 max-w-2xl leading-7 text-[#75666a]">{{ description }}</p>
  </div>
</template>