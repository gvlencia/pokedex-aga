<template>
  <div class="flex justify-center items-center gap-4 mt-8 mb-8">
    <button 
      @click="emit('previous')" 
      :disabled="props.currentPage <= 1"
      class="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600"
    >
      Previous
    </button>
    
    <span class="text-lg font-semibold">
      Page {{ props.currentPage }} of {{ props.totalPages }}
    </span>
    
    <button 
      @click="emit('next')" 
      :disabled="props.currentPage >= props.totalPages"
      class="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600"
    >
      Next
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  currentPage: Number,
  totalPages: Number
})

const emit = defineEmits(['previous', 'next'])
</script> 