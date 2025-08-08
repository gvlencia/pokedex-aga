<template>
     <div :class="['min-h-screen', bgClass(pokemon.types[0].type.name)]">
        <div class="mx-auto px-4 pt-10">
            <div class="relative">
                <h1 class="text-white text-3xl font-bold">{{ pokemon.name }}</h1>
                <p class="absolute right-0 top-0 text-white/60 font-bold">#{{ pokemon.number }}</p>
                <div class="flex gap-2 mt-2">
                    <span
                        v-for="type in pokemon.types"
                        :key="type.type.name"
                        class="bg-white/30 px-3 py-1 rounded-full text-white text-sm font-semibold"
                    >
                        {{ type.type.name }}
                    </span>
                </div>
            </div>
            <div class="flex justify-center">
                <img 
                    :src="pokemon.sprites.other.home.front_default || pokemon.sprites.front_default" 
                    :alt="pokemon.name"
                    class="w-full h-80 object-contain"
                />
            </div>
        </div>
        <div class="bg-white rounded-t-3xl p-6 shadow-lg">
            <div class="flex justify-around text-sm font-semibold text-gray-400 mb-4  pb-2">
                <span 
                    @click="activeTab = 'about'"
                    :class="[
                        'cursor-pointer pb-1',
                        activeTab === 'about' ? 'text-blue-600 border-b-2 border-blue-600' : ''
                    ]"
                >
                    About
                </span>
                <span 
                    @click="activeTab = 'stats'"
                    :class="[
                        'cursor-pointer pb-1',
                        activeTab === 'stats' ? 'text-blue-600 border-b-2 border-blue-600' : ''
                    ]"
                >
                    Base Stats
                </span>
                <span 
                    @click="activeTab = 'evolution'"
                    :class="[
                        'cursor-pointer pb-1',
                        activeTab === 'evolution' ? 'text-blue-600 border-b-2 border-blue-600' : ''
                    ]"
                >
                    Evolution
                </span>
                <span 
                    @click="activeTab = 'moves'"
                    :class="[
                        'cursor-pointer pb-1',
                        activeTab === 'moves' ? 'text-blue-600 border-b-2 border-blue-600' : ''
                    ]"
                >
                    Moves
                </span>
            </div>

            <div class="min-h-110">
                <div v-if="activeTab === 'about'" class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="text-center p-3 bg-gray-50 rounded-lg">
                            <p class="text-gray-500 text-sm">Height</p>
                            <p class="font-semibold">{{ pokemon.height / 10 }}m</p>
                        </div>
                        <div class="text-center p-3 bg-gray-50 rounded-lg">
                            <p class="text-gray-500 text-sm">Weight</p>
                            <p class="font-semibold">{{ pokemon.weight / 10 }}kg</p>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="font-semibold mb-2">Abilities</h3>
                        <div class="space-y-2">
                            <div v-for="ability in pokemon.abilities" :key="ability.ability.name" class="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span class="capitalize">{{ ability.ability.name.replace('-', ' ') }}</span>
                                <span v-if="ability.is_hidden" class="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded">Hidden</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 class="font-semibold mb-2">Base Experience</h3>
                        <p class="text-lg font-semibold text-blue-600">{{ pokemon.base_experience }}</p>
                    </div>
                </div>

                <div v-if="activeTab === 'stats'" class="space-y-4">
                    <div v-for="stat in pokemon.stats" :key="stat.stat.name" class="space-y-2">
                        <div class="flex justify-between items-center gap-4">
                            <div class="flex justify-between w-full sm:w-1/4">
                                <span class="text-sm font-medium capitalize">{{ stat.stat.name.replace('-', ' ') }}</span>
                                <span class="font-semibold">{{ stat.base_stat }}</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                    class="h-2 rounded-full transition-all duration-300"
                                    :class="(stat.base_stat) < 50 ? 'bg-red-500' : 'bg-green-500'"
                                    :style="{ width: `${(stat.base_stat / 100) * 100}%` }"
                                ></div>
                            </div>
                        </div>
                        
                    </div>
                </div>

                <div v-if="activeTab === 'evolution'" class="space-y-4">
                    <div v-if="evolutionPending" class="text-center py-8">
                        <div class="text-gray-400">
                            <svg class="w-8 h-8 mx-auto mb-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <p class="text-lg font-medium">Loading evolution data...</p>
                        </div>
                    </div>
                    
                    <div v-else-if="evolutionData" class="space-y-4">
                        <div class="bg-gray-50 rounded-lg p-4">
                            <h3 class="font-semibold mb-3">Evolution Chain</h3>
                            <div class="space-y-4">
                            
                                <div class="mt-4">
                                    <div class="flex flex-col sm:flex-row items-center gap-4 justify-center">
                                        <div class="text-center cursor-pointer hover:scale-105 transition-transform" @click="navigateToPokemon(evolutionData.chain.species.name)">
                                            <div class="w-full h-40 bg-white rounded-full p-2 shadow-md mb-2">
                                                <img 
                                                    :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${evolutionData.chain.species.url.split('/').slice(-2)[0]}.png`"
                                                    :alt="evolutionData.chain.species.name"
                                                    class="w-full h-full object-contain"
                                                    @error="$event.target.style.display='none'"
                                                />
                                            </div>
                                            <p class="text-sm font-semibold capitalize">{{ evolutionData.chain.species.name }}</p>
                                            <p class="text-xs text-gray-500">Base Form</p>
                                        </div>

                                        <div v-if="evolutionData.chain.evolves_to && evolutionData.chain.evolves_to.length > 0" class="">
                                            <div v-for="(evolution, index) in evolutionData.chain.evolves_to" :key="index" class="flex flex-col sm:flex-row items-center">
                                                <div class="text-blue-500 mb-2">
                                                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"></path>
                                                    </svg>
                                                </div>

                                                <div class="text-center cursor-pointer hover:scale-105 transition-transform" @click="navigateToPokemon(evolution.species.name)">
                                                    <div class="w-full h-40 bg-white rounded-full p-2 shadow-md mb-2">
                                                        <img 
                                                            :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${evolution.species.url.split('/').slice(-2)[0]}.png`"
                                                            :alt="evolution.species.name"
                                                            class="w-full h-full object-contain"
                                                            @error="$event.target.style.display='none'"
                                                        />
                                                    </div>
                                                    <p class="text-sm font-semibold capitalize">{{ evolution.species.name }}</p>
                                                    <p class="text-xs text-gray-500">Evolved Form</p>
                                                </div>

                                                <div v-if="evolution.evolves_to && evolution.evolves_to.length > 0" class="">
                                                    <div v-for="(furtherEvolution, furtherIndex) in evolution.evolves_to" :key="furtherIndex" class="flex flex-col sm:flex-row items-center">
                                                        <div class="text-blue-500 mb-2">
                                                            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd"></path>
                                                            </svg>
                                                        </div>
        
                                                        <div class="text-center cursor-pointer hover:scale-105 transition-transform" @click="navigateToPokemon(furtherEvolution.species.name)">
                                                            <div class="w-full h-40 bg-white rounded-full p-2 shadow-md mb-2">
                                                                <img 
                                                                    :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${furtherEvolution.species.url.split('/').slice(-2)[0]}.png`"
                                                                    :alt="furtherEvolution.species.name"
                                                                    class="w-full h-full object-contain"
                                                                    @error="$event.target.style.display='none'"
                                                                />
                                                            </div>
                                                            <p class="text-sm font-semibold capitalize">{{ furtherEvolution.species.name }}</p>
                                                            <p class="text-xs text-gray-500">Final Form</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- No Evolution Message -->
                                        <div v-else class="text-center text-gray-500">
                                            <p class="text-sm">This Pokemon does not evolve</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div v-else class="text-center py-8">
                        <div class="text-gray-400">
                            <svg class="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd"></path>
                            </svg>
                            <p class="text-lg font-medium">No Evolution Data</p>
                            <p class="text-sm">This Pokemon has no special form data</p>
                        </div>
                    </div>
                </div>

                <div v-if="activeTab === 'moves'" class="space-y-4">
                    <div class="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
                        <div 
                            v-for="move in pokemon.moves" 
                            :key="move.move.name"
                            class="p-2 bg-gray-50 rounded text-sm capitalize text-gray-700"
                        >
                            {{ move.move.name.replace('-', ' ') }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
  pokemon: Object
})
const activeTab = ref('about')
const showAllMoves = ref(false)

const { getCompleteEvolutionChain } = usePokemonApi()

// Fetch evolution chain data
const { data: evolutionData, pending: evolutionPending } = await getCompleteEvolutionChain(props.pokemon.name)


// Navigation function for evolution chain Pokemon
const navigateToPokemon = (pokemonName) => {
  navigateTo(`/pokemon/${pokemonName}`)
}

const bgClass = (type) => {
    switch (type) {
      case 'fire': return 'bg-red-400'
      case 'water': return 'bg-blue-400'
      case 'grass': return 'bg-emerald-400'
      case 'electric': return 'bg-yellow-400'
      case 'ice': return 'bg-cyan-300'
      case 'fighting': return 'bg-red-600'
      case 'poison': return 'bg-purple-400'
      case 'ground': return 'bg-yellow-600'
      case 'flying': return 'bg-indigo-300'
      case 'psychic': return 'bg-pink-400'
      case 'bug': return 'bg-green-500'
      case 'rock': return 'bg-yellow-700'
      case 'ghost': return 'bg-purple-600'
      case 'dragon': return 'bg-indigo-600'
      case 'dark': return 'bg-gray-700'
      case 'steel': return 'bg-gray-400'
      case 'fairy': return 'bg-pink-300'
      case 'normal': return 'bg-gray-300'
    }
  }
</script>