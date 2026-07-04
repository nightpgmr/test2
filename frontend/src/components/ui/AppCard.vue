<script setup lang="ts">
withDefaults(
  defineProps<{
    padding?: 'sm' | 'md' | 'lg'
    hoverable?: boolean
  }>(),
  {
    padding: 'md',
    hoverable: false,
  },
)
</script>

<template>
  <div
    class="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900"
    :class="[
      padding === 'sm' && 'p-4',
      padding === 'md' && 'p-6',
      padding === 'lg' && 'p-8',
      hoverable && 'transition hover:border-primary-300 hover:shadow-md dark:hover:border-primary-700',
    ]"
  >
    <slot />
  </div>
</template>
