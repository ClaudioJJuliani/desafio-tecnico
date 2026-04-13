<script setup>
defineProps({
  type: {
    type: String,
    default: 'button'
  },
  variant: {
    type: String,
    default: 'primary' // primary, secondary, danger, success
  },
  disabled: Boolean,
  loading: Boolean
});
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="glass-button flex items-center justify-center space-x-2"
    :class="{
      'bg-blue-500/20 border-blue-500/30 hover:bg-blue-500/30': variant === 'primary',
      'bg-white/5 border-white/10 hover:bg-white/10': variant === 'secondary',
      'bg-red-500/20 border-red-500/30 hover:bg-red-500/30 text-red-300': variant === 'danger',
      'bg-emerald-500/20 border-emerald-500/30 hover:bg-emerald-500/30 text-emerald-300': variant === 'success',
      'opacity-50 cursor-not-allowed': disabled || loading
    }"
  >
    <span v-if="loading" class="animate-spin mr-2">🌀</span>
    <slot />
  </button>
</template>
