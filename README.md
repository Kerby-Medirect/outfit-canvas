# Outfit Canvas - Weekly Outfit Planner

A fully functional interactive web application that allows users to create and plan outfits for each day of the week by dragging and dropping clothing items onto an outfit canvas.

![Outfit Canvas Screenshot](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Outfit+Canvas+Demo)

## 🌟 Features

### Core Features
- **Weekly Outfit Planner**: Plan outfits for all 7 days of the week
- **Drag & Drop Interface**: Intuitive drag-and-drop functionality for outfit creation
- **Wardrobe Categories**: Organized clothing items by category:
  - Headwear
  - Eyewear
  - Topwear
  - Bottomwear
  - Shoes
  - Accessories
  - Bags
- **Outfit Canvas**: Visual outfit builder with mannequin silhouette
- **Persistent Storage**: Outfits are automatically saved to localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Bonus Features
- **Random Outfit Generator**: Generate random outfit combinations
- **Custom Clothing Upload**: Add your own clothing items with images
- **Export Functionality**: Export outfits as images or JSON
- **Import/Export**: Save and share your weekly outfit plans
- **Search & Filter**: Find clothing items quickly by name, color, or brand
- **Category Filtering**: Filter wardrobe by clothing categories

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Kerby-Medirect/outfit-canvas.git
cd outfit-canvas
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎯 How to Use

### Planning Your Weekly Outfits

1. **Select a Day**: Click on any day in the weekly calendar at the top
2. **Browse Wardrobe**: Use the sidebar to browse your clothing items
3. **Filter Items**: Use the search bar or category filters to find specific items
4. **Drag & Drop**: Drag clothing items from the wardrobe to the outfit canvas
5. **Arrange Items**: Items automatically layer correctly (shoes → bottoms → tops → accessories)
6. **Remove Items**: Click the X button on any item in the canvas to remove it

### Adding Custom Clothing

1. Click the **+** button in the wardrobe sidebar
2. Upload an image of your clothing item
3. Fill in the details (name, category, color, brand, season)
4. Click "Add Item" to add it to your wardrobe

### Random Outfit Generation

- Click the "Random Outfit" button in the header to generate a random outfit for the selected day
- The generator includes required items (tops, bottoms, shoes) and randomly adds accessories

### Export & Import

- **Export**: Click the download icon to export your current outfit as an image or your entire weekly plan as JSON
- **Import**: Click the upload icon to import a previously saved weekly outfit plan

## 🛠 Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: TailwindCSS
- **Drag & Drop**: @hello-pangea/dnd (react-beautiful-dnd successor)
- **State Management**: Zustand with persistence
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Export**: html2canvas, jsPDF, JSZip

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Header.tsx       # App header with controls
│   ├── WeeklyCalendar.tsx # Day selection calendar
│   ├── WardrobeSidebar.tsx # Clothing items sidebar
│   ├── OutfitCanvas.tsx # Main outfit building area
│   └── AddClothingModal.tsx # Custom clothing upload modal
├── store/               # State management
│   └── useStore.ts      # Zustand store configuration
├── types/               # TypeScript type definitions
│   └── index.ts         # All application types
├── data/                # Sample data
│   └── sampleData.ts    # Pre-loaded clothing items
├── utils/               # Utility functions
│   ├── index.ts         # General utilities
│   └── export.ts        # Export/import functionality
└── App.tsx              # Main application component
```

## 🎨 Design Features

- **Modern UI**: Clean, modern interface inspired by contemporary design systems
- **Responsive Layout**: Adapts to different screen sizes
- **Visual Feedback**: Hover effects, drag states, and smooth transitions
- **Accessibility**: Proper ARIA labels and keyboard navigation support
- **Color Coding**: Visual indicators for outfit completion status

## 🔧 Customization

### Adding New Clothing Categories

1. Update the `ClothingCategory` type in `src/types/index.ts`
2. Add the new category to `CLOTHING_CATEGORIES` array
3. Update `CATEGORY_LABELS` with display names
4. Adjust z-index mapping in `src/store/useStore.ts` for proper layering

### Modifying Sample Data

Edit `src/data/sampleData.ts` to change the pre-loaded clothing items.

### Styling Customization

The app uses TailwindCSS. Modify `tailwind.config.js` to customize colors, fonts, and other design tokens.

## 📱 Mobile Experience

The app is fully responsive and optimized for mobile devices:
- Collapsible sidebar on mobile
- Touch-friendly drag and drop
- Optimized button sizes and spacing
- Responsive typography and layouts

## 🔄 Data Persistence

- Outfits are automatically saved to browser localStorage
- Data persists across browser sessions
- Import/export functionality for backup and sharing

## 🚧 Future Enhancements

- Weather-based outfit suggestions
- Color coordination recommendations
- Social sharing features
- Cloud storage integration
- Outfit history and favorites
- Advanced filtering (by season, weather, occasion)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Sample clothing images from Unsplash
- Icons from Lucide React
- Drag and drop functionality from @hello-pangea/dnd
- Built with React and TypeScript

---

**Enjoy planning your weekly outfits with Outfit Canvas!** 👗👔👠