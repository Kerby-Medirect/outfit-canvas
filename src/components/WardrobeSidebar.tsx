import React, { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import { useStore } from '../store/useStore';
import { CLOTHING_CATEGORIES, CATEGORY_LABELS, type ClothingCategory } from '../types';
import { filterClothingItems, cn } from '../utils';
import { AddClothingModal } from './AddClothingModal';

export const WardrobeSidebar: React.FC = () => {
  const {
    items,
    selectedCategory,
    searchQuery,
    setSelectedCategory,
    setSearchQuery
  } = useStore();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredItems = filterClothingItems(items, selectedCategory, searchQuery);

  const handleCategoryChange = (category: ClothingCategory | 'all') => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="flex flex-col h-full max-h-96 lg:max-h-none">
      {/* Header */}
      <div className="p-3 lg:p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Wardrobe</h2>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            title="Add custom clothing item"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-gray-700">
            <Filter className="h-4 w-4" />
            <span>Categories</span>
          </div>
          
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => handleCategoryChange('all')}
              className={cn(
                'px-3 py-1 text-xs rounded-full transition-colors',
                selectedCategory === 'all'
                  ? 'bg-blue-100 text-blue-800 border border-blue-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              All
            </button>
            {CLOTHING_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  'px-3 py-1 text-xs rounded-full transition-colors',
                  selectedCategory === category
                    ? 'bg-blue-100 text-blue-800 border border-blue-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {CATEGORY_LABELS[category]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto p-3 lg:p-4">
        <Droppable droppableId="wardrobe">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={cn(
                'space-y-3',
                snapshot.isDraggingOver && 'bg-red-50 rounded-lg p-2'
              )}
            >
              {filteredItems.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-sm">No items found</div>
                  {searchQuery && (
                    <div className="text-xs mt-1">
                      Try adjusting your search or category filter
                    </div>
                  )}
                </div>
              ) : (
                filteredItems.map((item, index) => (
                  <Draggable key={item.id} draggableId={item.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={cn(
                          'clothing-item bg-white rounded-lg border border-gray-200 p-3 shadow-sm',
                          'hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing',
                          snapshot.isDragging && 'shadow-lg rotate-3 scale-105'
                        )}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://via.placeholder.com/48x48/e5e7eb/9ca3af?text=${item.category.charAt(0).toUpperCase()}`;
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">
                              {item.name}
                            </div>
                            <div className="text-xs text-gray-500 truncate">
                              {item.color}
                            </div>
                            {item.brand && (
                              <div className="text-xs text-gray-400 truncate">
                                {item.brand}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>

      {/* Footer */}
      <div className="p-3 lg:p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-500 text-center">
          {filteredItems.length} of {items.length} items
        </div>
      </div>
      
      <AddClothingModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};
