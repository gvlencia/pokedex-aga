<!-- ~/components/PokemonCard.vue -->
<template>
  <div 
    :class="['relative w-full h-44 rounded-2xl flex flex-col px-4 py-3 text-white cursor-pointer transition-transform hover:scale-105', bgClass]"
    @click="navigateToDetail"
  >
    <span class="text-lg font-semibold text-black/20 text-right">#{{ number }}</span>
    <h2 class="text-lg font-bold">{{ name }}</h2>
    <div class="flex flex-row">
      <div class="flex flex-col gap-2">
      <span
        v-for="type in types"
        :key="type"
        class="bg-white/20 text-xs font-medium px-3 py-1 rounded-full"
      >
        {{ type }}
      </span>
    </div>
    </div>
    
    
    <div class="absolute bottom-2 right-3">
      <img :src="image" :alt="name" class="w-full h-30 sm:h-40" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  name: String,
  number: [String, Number],
  image: String,
  types: Array
})

const bgClass = computed(() => {
  // Check for dual types first (prioritize the first type found)
  for (const type of props.types) {
    switch (type) {
      case 'Fire': return 'bg-red-400'
      case 'Water': return 'bg-blue-400'
      case 'Grass': return 'bg-emerald-400'
      case 'Electric': return 'bg-yellow-400'
      case 'Ice': return 'bg-cyan-300'
      case 'Fighting': return 'bg-red-600'
      case 'Poison': return 'bg-purple-400'
      case 'Ground': return 'bg-yellow-600'
      case 'Flying': return 'bg-indigo-300'
      case 'Psychic': return 'bg-pink-400'
      case 'Bug': return 'bg-green-500'
      case 'Rock': return 'bg-yellow-700'
      case 'Ghost': return 'bg-purple-600'
      case 'Dragon': return 'bg-indigo-600'
      case 'Dark': return 'bg-gray-700'
      case 'Steel': return 'bg-gray-400'
      case 'Fairy': return 'bg-pink-300'
      case 'Normal': return 'bg-gray-300'
    }
  }
  return 'bg-gray-300'
})

const navigateToDetail = () => {
  // Extract the Pokemon ID from the number prop
  const pokemonName = typeof props.name === 'string' ? props.name.replace('#', '') : props.name
  navigateTo(`/pokemon/${pokemonName}`)
}
</script>