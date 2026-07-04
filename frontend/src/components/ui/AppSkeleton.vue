<script setup lang="ts">
withDefaults(
  defineProps<{
    lines?: number
  }>(),
  {
    lines: 3,
  },
)
</script>

<template>
  <div class="animate-pulse space-y-3">
    <div
      v-for="line in lines"
      :key="line"
      class="h-4 rounded-md bg-gray-200 dark:bg-gray-800"
      :class="line === lines ? 'w-2/3' : 'w-full'"
    />
  </div>
</template>
