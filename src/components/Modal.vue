<script setup>
defineProps({
  show: Boolean,
})
const emit = defineEmits(['close'])
</script>
<template>
  <transition
    name="modal"
    enter-from-class=" ease-out opacity-0 scale-125"
    enter-to-class="opacity-100 "
    enter-active-class="transition duration-300"
    leave-from-class="opacity-100  ease-in"
    leave-to-class="opacity-0"
    leave-active-class="transition duration-300"
  >
    <div v-if="show" class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div class="bg-white p-6 rounded shadow-lg w-96">
        <h2 class="text-xl font-semibold mb-4">
          <slot name="header">Default header</slot>
        </h2>
        <p class="mb-4">
          <slot name="content">default body</slot>
        </p>
        <button
          @click="emit('close')"
          class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  </transition>
</template>
