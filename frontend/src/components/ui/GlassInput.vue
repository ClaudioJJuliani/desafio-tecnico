<script setup>
defineProps({
  modelValue: [String, Number],
  label: String,
  type: {
    type: String,
    default: 'text'
  },
  placeholder: String,
  required: Boolean,
  error: String
});

defineEmits(['update:modelValue']);
</script>

<template>
  <div class="space-y-1">
    <label v-if="label" class="block text-sm font-medium text-white/60 ml-1">
      {{ label }} <span v-if="required" class="text-red-400">*</span>
    </label>
    
    <input
      v-if="type !== 'textarea'"
      :type="type"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :placeholder="placeholder"
      class="glass-input w-full"
      :class="{ 'border-red-500/50 bg-red-500/5': error }"
    />
    
    <textarea
      v-else
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :placeholder="placeholder"
      rows="4"
      class="glass-input w-full resize-none"
      :class="{ 'border-red-500/50 bg-red-500/5': error }"
    ></textarea>
    
    <p v-if="error" class="text-xs text-red-400 ml-1">{{ error }}</p>
  </div>
</template>
