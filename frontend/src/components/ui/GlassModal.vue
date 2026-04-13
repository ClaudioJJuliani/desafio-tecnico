<script setup>
defineProps({
  show: Boolean,
  title: String
});

defineEmits(['close']);
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="$emit('close')"></div>
        
        <!-- Modal Content -->
        <div class="glass-dark border border-white/20 rounded-3xl w-full max-w-2xl shadow-2xl relative z-10 overflow-hidden max-h-[90vh] flex flex-col">
          <header class="p-6 border-b border-white/10 flex items-center justify-between">
            <h3 class="text-xl font-bold tracking-tight">{{ title }}</h3>
            <button @click="$emit('close')" class="p-2 hover:bg-white/10 rounded-full transition-colors">
              ✕
            </button>
          </header>
          
          <div class="p-8 overflow-y-auto">
            <slot />
          </div>
          
          <footer v-if="$slots.footer" class="p-6 border-t border-white/10 bg-white/5 flex justify-end space-x-4">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
