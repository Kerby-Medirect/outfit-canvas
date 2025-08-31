import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  AppState, 
  ClothingItem, 
  DayOfWeek, 
  ClothingCategory, 
  OutfitItem,
  WeeklyOutfits
} from '../types';
import { DAYS_OF_WEEK } from '../types';
import { sampleClothingItems } from '../data/sampleData';

const getZIndexForCategory = (category: ClothingCategory): number => {
  const zIndexMap: Record<ClothingCategory, number> = {
    shoes: 1,
    bottomwear: 2,
    topwear: 3,
    bags: 4,
    accessories: 5,
    eyewear: 6,
    headwear: 7,
  };
  return zIndexMap[category] || 1;
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Wardrobe state
      items: sampleClothingItems,
      categories: ['headwear', 'eyewear', 'topwear', 'bottomwear', 'shoes', 'accessories', 'bags'],
      selectedCategory: 'all',
      searchQuery: '',

      // Outfit planner state
      weeklyOutfits: DAYS_OF_WEEK.reduce((acc, day) => {
        acc[day] = { day, items: [] };
        return acc;
      }, {} as any),
      selectedDay: 'monday',
      isLoading: false,

      // Actions
      addClothingItem: (item: ClothingItem) => {
        set((state) => ({
          items: [...state.items, item]
        }));
      },

      removeClothingItem: (id: string) => {
        set((state) => ({
          items: state.items.filter(item => item.id !== id)
        }));
      },

      setSelectedCategory: (category: ClothingCategory | 'all') => {
        set({ selectedCategory: category });
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },

      setSelectedDay: (day: DayOfWeek) => {
        set({ selectedDay: day });
      },

      addItemToOutfit: (day: DayOfWeek, item: ClothingItem, position: { x: number; y: number }) => {
        set((state) => {
          const outfitItem: OutfitItem = {
            clothingItem: item,
            position,
            zIndex: getZIndexForCategory(item.category)
          };

          const updatedOutfits = { ...state.weeklyOutfits };
          
          // Remove existing item of same category to avoid duplicates
          updatedOutfits[day] = {
            ...updatedOutfits[day],
            items: [
              ...updatedOutfits[day].items.filter(
                existingItem => existingItem.clothingItem.category !== item.category
              ),
              outfitItem
            ]
          };

          return { weeklyOutfits: updatedOutfits };
        });
      },

      removeItemFromOutfit: (day: DayOfWeek, itemId: string) => {
        set((state) => {
          const updatedOutfits = { ...state.weeklyOutfits };
          updatedOutfits[day] = {
            ...updatedOutfits[day],
            items: updatedOutfits[day].items.filter(
              item => item.clothingItem.id !== itemId
            )
          };
          return { weeklyOutfits: updatedOutfits };
        });
      },

      updateItemPosition: (day: DayOfWeek, itemId: string, position: { x: number; y: number }) => {
        set((state) => {
          const updatedOutfits = { ...state.weeklyOutfits };
          updatedOutfits[day] = {
            ...updatedOutfits[day],
            items: updatedOutfits[day].items.map(item =>
              item.clothingItem.id === itemId
                ? { ...item, position }
                : item
            )
          };
          return { weeklyOutfits: updatedOutfits };
        });
      },

      clearDayOutfit: (day: DayOfWeek) => {
        set((state) => {
          const updatedOutfits = { ...state.weeklyOutfits };
          updatedOutfits[day] = { day, items: [] };
          return { weeklyOutfits: updatedOutfits };
        });
      },

      generateRandomOutfit: (day: DayOfWeek) => {
        const state = get();
        const categories = ['topwear', 'bottomwear', 'shoes'] as ClothingCategory[];
        const optionalCategories = ['headwear', 'eyewear', 'accessories', 'bags'] as ClothingCategory[];
        
        const outfitItems: OutfitItem[] = [];
        
        // Add required categories
        categories.forEach((category, index) => {
          const categoryItems = state.items.filter(item => item.category === category);
          if (categoryItems.length > 0) {
            const randomItem = categoryItems[Math.floor(Math.random() * categoryItems.length)];
            outfitItems.push({
              clothingItem: randomItem,
              position: { x: 50 + (index * 10), y: 50 + (index * 10) },
              zIndex: getZIndexForCategory(category)
            });
          }
        });

        // Randomly add optional categories (50% chance each)
        optionalCategories.forEach((category, index) => {
          if (Math.random() > 0.5) {
            const categoryItems = state.items.filter(item => item.category === category);
            if (categoryItems.length > 0) {
              const randomItem = categoryItems[Math.floor(Math.random() * categoryItems.length)];
              outfitItems.push({
                clothingItem: randomItem,
                position: { x: 60 + (index * 15), y: 40 + (index * 15) },
                zIndex: getZIndexForCategory(category)
              });
            }
          }
        });

        set((state) => {
          const updatedOutfits = { ...state.weeklyOutfits };
          updatedOutfits[day] = { day, items: outfitItems };
          return { weeklyOutfits: updatedOutfits };
        });
      },

      saveToLocalStorage: () => {
        // This is handled automatically by the persist middleware
      },

      loadFromLocalStorage: () => {
        // This is handled automatically by the persist middleware
      },

      importWeeklyOutfits: (importedOutfits: WeeklyOutfits) => {
        set({ weeklyOutfits: importedOutfits });
      },
    }),
    {
      name: 'outfit-planner-storage',
      partialize: (state) => ({
        weeklyOutfits: state.weeklyOutfits,
        items: state.items,
      }),
    }
  )
);
