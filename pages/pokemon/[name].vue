<template>
  <div>
    <div v-if="!pending && !error">
      <PokeDetail :pokemon="pokemonData" />
    </div>
    
  </div>
</template>

<script setup>
import PokeDetail from '~/components/PokeDetail.vue'

const route = useRoute()
const pokemonName = route.params.name

const { getPokemonData } = usePokemonApi()

const { data: pokemonData, pending, error } = await getPokemonData(pokemonName)
  
</script> 