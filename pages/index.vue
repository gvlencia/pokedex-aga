<template>
  <div>
    <h1 class="text-center text-4xl font-bold mt-10">Pokedex</h1>
    <div v-if="pending" class="text-center text-xl mt-10">Loading...</div>
    <div v-else-if="error" class="text-center text-xl mt-10 text-red-500">Error loading pokemon data</div>
    <div v-else>
      <div class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 p-4">
        <PokemonCard
          v-for="pokemon in pokemons"
          :key="pokemon.number"
          :name="pokemon.name"
          :number="pokemon.number"
          :image="pokemon.image"
          :types="pokemon.types"
        />
      </div>
      
      <!-- Pagination -->
      <Pagination 
        :current-page="currentPage"
        :total-pages="totalPages"
        @previous="previousPage"
        @next="nextPage"
      />
    </div>
  </div>
</template>

<script setup>
import PokemonCard from '~/components/PokeCard.vue'
import Pagination from '~/components/Pagination.vue'

// Pagination state
const currentPage = ref(1)
const itemsPerPage = 20

// Calculate offset based on current page
const offset = computed(() => (currentPage.value - 1) * itemsPerPage)

// Get config
const config = useRuntimeConfig()

// Create reactive URL for fetching
const pokemonUrl = computed(() => 
  `${config.public.POKEAPI_URL}/pokemon?offset=${offset.value}&limit=${itemsPerPage}`
)

// Fetch pokemon data with pagination
const { data: dataPokemons, pending, error } = await useFetch(pokemonUrl)

// Calculate total pages (assuming there are 1008 pokemon total)
const totalPokemon = 1008
const totalPages = computed(() => Math.ceil(totalPokemon / itemsPerPage))

// Fetch individual pokemon data for types - reactive to dataPokemons changes
const pokemonsWithTypes = ref([])

// Watch for changes in dataPokemons and refetch individual data
watch(dataPokemons, async (newData) => {
  if (newData?.results) {
    const pokemonPromises = newData.results.map(async (pokemon, index) => {
      // Calculate the actual pokemon number based on current page and offset
      const actualIndex = offset.value + index
      const pokemonNumber = String(actualIndex + 1).padStart(3, '0')
      const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
      const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${actualIndex + 1}.png`
      
      // Fetch individual pokemon data to get types
      const { data: pokemonData } = await useFetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`)
      
      const types = pokemonData.value?.types?.map(type => 
        type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)
      ) || []
      
      return {
        number: pokemonNumber,
        name: pokemonName,
        image,
        types
      }
    })
    
    const results = await Promise.all(pokemonPromises)
    pokemonsWithTypes.value = results
  }
}, { immediate: true })

const pokemons = computed(() => pokemonsWithTypes.value)

// Pagination functions
const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}
</script>