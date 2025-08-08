# 🎮 Pokedex - Pokemon Explorer

A modern, interactive Pokedex built with **Nuxt 3** and **Vue 3** that allows users to explore Pokemon data from the PokeAPI. Features a beautiful UI with pagination, detailed Pokemon information, evolution chains, and more.

![Pokedex Preview](https://img.shields.io/badge/Nuxt-3.0-green) ![Vue](https://img.shields.io/badge/Vue-3.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## ✨ Features

### 🎯 Core Features
- **Pokemon List** - Browse all Pokemon with pagination
- **Detailed Pokemon Information** - Comprehensive Pokemon details
- **Evolution Chains** - View complete evolution families
- **Responsive Design** - Works on all devices
- **Modern UI/UX** - Beautiful, intuitive interface

### 📱 Pokemon Cards
- **Visual Pokemon Cards** with sprites and information
- **Type-based Color Coding** for different Pokemon types
- **Clickable Cards** that navigate to detail pages
- **Hover Effects** with smooth animations

### 🔍 Pokemon Details
- **Comprehensive Information** including stats, abilities, and moves
- **Tabbed Interface** with About, Stats, Evolution, and Moves tabs
- **Interactive Evolution Chains** with clickable Pokemon
- **Visual Stat Bars** with color-coded progress indicators

### 📊 Statistics & Data
- **Base Stats** with visual progress bars
- **Physical Information** (height, weight, base experience)
- **Abilities List** with hidden ability indicators
- **Moves List** showing all available moves
- **Type Information** with color-coded badges

### 🔄 Evolution System
- **Complete Evolution Chains** showing all evolution stages
- **Evolution Triggers** (level up, items, etc.)
- **Clickable Evolution Pokemon** for easy navigation
- **Visual Evolution Flow** with arrows and progression

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/pokedex-aga.git
   cd pokedex-aga
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## 🛠️ Technology Stack

- **Frontend Framework**: Nuxt 3
- **UI Framework**: Vue 3 (Composition API)
- **Styling**: Tailwind CSS
- **API**: PokeAPI (https://pokeapi.co/)
- **Language**: TypeScript
- **Package Manager**: npm/yarn

## 📁 Project Structure

```
pokedex-aga/
├── assets/
│   └── css/
│       └── main.css
├── components/
│   ├── PokeCard.vue          # Pokemon card component
│   ├── PokeDetail.vue        # Pokemon detail component
│   └── Pagination.vue        # Pagination component
├── pages/
│   └── index.vue             # Main Pokedex page
├── composables/
│   └── usePokemon.ts         # Pokemon data composable
├── types/
│   └── response/
│       └── pokemon.ts        # TypeScript interfaces
├── server/
│   └── api/
│       └── pokemons.ts       # Server API endpoints
└── public/
    ├── favicon.ico
    └── _robots.txt
```

## 🎮 Usage

### Browsing Pokemon
1. **Main Page**: View all Pokemon in a grid layout
2. **Pagination**: Navigate through Pokemon using Previous/Next buttons
3. **Search**: Click on any Pokemon card to view detailed information

### Pokemon Details
1. **About Tab**: View basic information, abilities, and physical stats
2. **Stats Tab**: See base stats with visual progress bars
3. **Evolution Tab**: Explore evolution chains and related Pokemon
4. **Moves Tab**: Browse all available moves for the Pokemon

### Evolution Chains
- **Click on Pokemon** in evolution chains to navigate to their detail pages
- **View evolution triggers** and requirements
- **Explore complete evolution families**

## 🔧 API Integration

The application uses the **PokeAPI** for all Pokemon data:

### Main Endpoints Used
- `https://pokeapi.co/api/v2/pokemon` - Pokemon list
- `https://pokeapi.co/api/v2/pokemon/{id}` - Individual Pokemon data
- `https://pokeapi.co/api/v2/pokemon-species/{name}` - Species data
- `https://pokeapi.co/api/v2/evolution-chain/{id}` - Evolution chains

### Data Fetching
- **Server-side rendering** for better performance
- **Reactive data** with Vue 3 Composition API
- **Error handling** for failed API requests
- **Loading states** for better UX

## 🎨 UI/UX Features

### Design System
- **Type-based Color Coding**: Each Pokemon type has its own color
- **Responsive Grid Layout**: Adapts to different screen sizes
- **Smooth Animations**: Hover effects and transitions
- **Modern Card Design**: Clean, accessible interface

### Color Scheme
- **Fire**: Red variants
- **Water**: Blue variants
- **Grass**: Green variants
- **Electric**: Yellow variants
- **And more...** for all Pokemon types

### Interactive Elements
- **Hover Effects**: Scale animations on cards
- **Click Feedback**: Visual response to user interactions
- **Loading States**: Spinners and progress indicators
- **Error Handling**: Graceful fallbacks for missing data

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full-featured experience
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Touch-friendly interface

## 🚀 Deployment

### Build for Production
```bash
npm run build
# or
yarn build
```

### Preview Production Build
```bash
npm run preview
# or
yarn preview
```

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect Nuxt 3
3. Deploy with zero configuration

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **PokeAPI** for providing comprehensive Pokemon data
- **Nuxt Team** for the amazing framework
- **Vue.js Team** for the reactive framework
- **Tailwind CSS** for the utility-first CSS framework

## 📞 Support

If you have any questions or need help with the project:

- **Create an issue** on GitHub
- **Contact the maintainer** via email
- **Check the documentation** for common questions

---

**Made with ❤️ using Nuxt 3 and Vue 3**
