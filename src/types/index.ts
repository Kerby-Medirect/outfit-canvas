export type ClothingCategory = 
  | 'headwear'
  | 'eyewear' 
  | 'topwear'
  | 'bottomwear'
  | 'shoes'
  | 'accessories'
  | 'bags';

export interface ClothingItem {
  id: string;
  name: string;
  category: ClothingCategory;
  imageUrl: string;
  color: string;
  brand?: string;
  season?: 'spring' | 'summer' | 'fall' | 'winter' | 'all';
}

export interface OutfitItem {
  clothingItem: ClothingItem;
  position: {
    x: number;
    y: number;
  };
  zIndex: number;
}

export interface DayOutfit {
  day: DayOfWeek;
  items: OutfitItem[];
  name?: string;
}

export type DayOfWeek = 
  | 'monday'
  | 'tuesday' 
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface WeeklyOutfits {
  [key: string]: DayOutfit;
}

export interface WardrobeState {
  items: ClothingItem[];
  categories: ClothingCategory[];
  selectedCategory: ClothingCategory | 'all';
  searchQuery: string;
}

export interface OutfitPlannerState {
  weeklyOutfits: WeeklyOutfits;
  selectedDay: DayOfWeek;
  isLoading: boolean;
}

export interface AppState extends WardrobeState, OutfitPlannerState {
  // Actions
  addClothingItem: (item: ClothingItem) => void;
  removeClothingItem: (id: string) => void;
  setSelectedCategory: (category: ClothingCategory | 'all') => void;
  setSearchQuery: (query: string) => void;
  setSelectedDay: (day: DayOfWeek) => void;
  addItemToOutfit: (day: DayOfWeek, item: ClothingItem, position: { x: number; y: number }) => void;
  removeItemFromOutfit: (day: DayOfWeek, itemId: string) => void;
  updateItemPosition: (day: DayOfWeek, itemId: string, position: { x: number; y: number }) => void;
  clearDayOutfit: (day: DayOfWeek) => void;
  generateRandomOutfit: (day: DayOfWeek) => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  importWeeklyOutfits: (outfits: WeeklyOutfits) => void;
}

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday', 
  'thursday',
  'friday',
  'saturday',
  'sunday'
];

export const CLOTHING_CATEGORIES: ClothingCategory[] = [
  'headwear',
  'eyewear',
  'topwear', 
  'bottomwear',
  'shoes',
  'accessories',
  'bags'
];

export const CATEGORY_LABELS: Record<ClothingCategory, string> = {
  headwear: 'Headwear',
  eyewear: 'Eyewear',
  topwear: 'Tops',
  bottomwear: 'Bottoms', 
  shoes: 'Shoes',
  accessories: 'Accessories',
  bags: 'Bags'
};

export const DAY_LABELS: Record<DayOfWeek, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday', 
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday'
};
