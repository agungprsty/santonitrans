<script setup>
import { computed } from 'vue'
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  ariaLabel: { type: String, default: 'Toggle' }
})
const emit = defineEmits(['update:modelValue'])

const isOn = computed(() => props.modelValue)

function toggle() {
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="isOn.toString()"
    :aria-label="ariaLabel"
    @click="toggle"
    class="relative inline-flex items-center h-6 w-11 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-300"
    :class="isOn ? 'bg-emerald-600' : 'bg-gray-200'"
  >
    <span
      class="inline-block h-5 w-5 bg-white rounded-full shadow transform transition-transform"
      :class="isOn ? 'translate-x-5' : 'translate-x-0'"
    />
  </button>
</template>
