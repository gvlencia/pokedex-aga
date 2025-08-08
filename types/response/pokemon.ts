export interface PokemonResult {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string 
  previous: string 
  results: PokemonResult[]
}

// export interface PokemonDetailResponse {
//   id: number
//   name: string
//   types: Array<{
//     slot: number
//     type: {
//       name: string
//       url: string
//     }
//   }>
//   sprites: {
//     other: {
//       home: {
//         front_default: string
//       }
//     }
//   }
// } 