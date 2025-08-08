export const usePokemonApi = () => {
  const config = useRuntimeConfig()

  const getPokemonList = async (offset: number = 0, limit: number = 20) => {
    return await useFetch(`${config.public.POKEAPI_URL}/pokemon?offset=${offset}&limit=${limit}`)
  }

  const getPokemonListReactive = (url: Ref<string>) => {
    return useFetch(url)
  }

  const getPokemonListWithConfig = (config: any, offset: Ref<number>, limit: number = 20) => {
    const url = computed(() => `${config.public.POKEAPI_URL}/pokemon?offset=${offset.value}&limit=${limit}`)
    return useFetch(url)
  }

  const getPokemonData = async (pokemonName: string) => {
    return await useFetch(`${config.public.POKEAPI_URL}/pokemon/${pokemonName}`)
  }

  const getPokemonSpecies = async (pokemonName: string) => {
    return await useFetch(`${config.public.POKEAPI_URL}/pokemon-species/${pokemonName}/`)
  }

  const getEvolutionChain = async (evolutionChainUrl: string) => {
    return await useFetch(evolutionChainUrl)
  }

  const getPokemonWithTypes = async (pokemonList: any[], offset: number) => {
    const pokemonPromises = pokemonList.map(async (pokemon, index) => {
      const actualIndex = offset + index
      const pokemonNumber = String(actualIndex + 1).padStart(3, '0')
      const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
      const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${actualIndex + 1}.png`
      
      const { data: pokemonData } = await getPokemonData(pokemon.name)
      
      const types = (pokemonData.value as any)?.types?.map((type: any) => 
        type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)
      ) || []
      
      return {
        number: pokemonNumber,
        name: pokemonName,
        image,
        types
      }
    })
    
    return await Promise.all(pokemonPromises)
  }

  const getCompleteEvolutionChain = async (pokemonName: string) => {
    const { data: speciesData } = await getPokemonSpecies(pokemonName)
    
    const evolutionChainUrl = (speciesData.value as any)?.evolution_chain?.url
    if (evolutionChainUrl) {
      return await getEvolutionChain(evolutionChainUrl)
    }
    
    return { data: null, pending: false }
  }

  return {
    getPokemonList,
    getPokemonListReactive,
    getPokemonListWithConfig,
    getPokemonData,
    getPokemonSpecies,
    getEvolutionChain,
    getPokemonWithTypes,
    getCompleteEvolutionChain
  }
} 