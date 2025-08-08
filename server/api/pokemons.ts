export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const res = await $fetch(`${config.public.POKEAPI_URL}/pokemon?limit=20`)
  return res
})