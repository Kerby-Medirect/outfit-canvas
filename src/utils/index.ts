import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ClothingItem, ClothingCategory } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function filterClothingItems(
  items: ClothingItem[],
  category: ClothingCategory | 'all',
  searchQuery: string
): ClothingItem[] {
  let filtered = items;

  // Filter by category
  if (category !== 'all') {
    filtered = filtered.filter(item => item.category === category);
  }

  // Filter by search query
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.color.toLowerCase().includes(query) ||
      item.brand?.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  }

  return filtered;
}

export function formatDayName(day: string): string {
  return day.charAt(0).toUpperCase() + day.slice(1);
}

export function getCategoryIcon(category: ClothingCategory): string {
  const icons: Record<ClothingCategory, string> = {
    headwear: '🧢',
    eyewear: '👓',
    topwear: '👕',
    bottomwear: '👖',
    shoes: '👟',
    accessories: '💍',
    bags: '👜'
  };
  return icons[category] || '👕';
}

export function generateUniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function downloadAsImage(canvas: HTMLCanvasElement, filename: string = 'outfit.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL();
  link.click();
}

export function exportWeeklyOutfitsAsJSON(outfits: any): string {
  return JSON.stringify(outfits, null, 2);
}

export function importWeeklyOutfitsFromJSON(jsonString: string): any {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error parsing JSON:', error);
    return null;
  }
}

export function getSeasonalItems(items: ClothingItem[], season?: string): ClothingItem[] {
  if (!season) return items;
  
  return items.filter(item => 
    item.season === season || item.season === 'all'
  );
}

export function getRandomColor(): string {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
