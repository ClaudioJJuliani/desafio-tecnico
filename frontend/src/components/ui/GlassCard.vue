<template>
  <div class="glass-card">
    <div v-if="$slots.header" class="mb-4 border-b border-white/10 pb-4">
      <slot name="header" />
    </div>
    <slot />
    <div v-if="$slots.footer" class="mt-6 pt-4 border-t border-white/10">
      <slot name="footer" />
    </div>
  </div>
</template>
