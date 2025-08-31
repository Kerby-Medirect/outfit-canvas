import React from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import { X, Move } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatDayName, cn } from '../utils';

export const OutfitCanvas: React.FC = () => {
  const {
    selectedDay,
    weeklyOutfits,
    removeItemFromOutfit,

  } = useStore();

  const currentOutfit = weeklyOutfits[selectedDay];

  const handleRemoveItem = (itemId: string) => {
    removeItemFromOutfit(selectedDay, itemId);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Canvas Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {formatDayName(selectedDay)} Outfit
        </h2>
        <p className="text-gray-600">
          Drag clothing items from the wardrobe to create your outfit
        </p>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 relative">
        <Droppable droppableId="outfit-canvas">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              data-testid="outfit-canvas"
              className={cn(
                'relative w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] rounded-xl border-2 border-dashed transition-all duration-200',
                'bg-gradient-to-br from-gray-50 to-gray-100',
                snapshot.isDraggingOver
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-gray-300'
              )}
            >
              {/* Mannequin Silhouette */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="mannequin-silhouette w-32 h-48 sm:w-40 sm:h-60 lg:w-48 lg:h-72 opacity-20" />
              </div>

              {/* Drop Zone Message */}
              {currentOutfit.items.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-gray-400 text-lg mb-2">
                      Drop clothing items here
                    </div>
                    <div className="text-gray-300 text-sm">
                      Start building your {formatDayName(selectedDay)} outfit
                    </div>
                  </div>
                </div>
              )}

              {/* Outfit Items */}
              {currentOutfit.items
                .sort((a, b) => a.zIndex - b.zIndex)
                .map((outfitItem, index) => (
                  <Draggable
                    key={outfitItem.clothingItem.id}
                    draggableId={outfitItem.clothingItem.id}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={cn(
                          'absolute group',
                          snapshot.isDragging && 'z-50'
                        )}
                        style={{
                          left: `${outfitItem.position.x}px`,
                          top: `${outfitItem.position.y}px`,
                          zIndex: outfitItem.zIndex,
                          ...provided.draggableProps.style,
                        }}
                      >
                        <div className="relative">
                          {/* Clothing Item */}
                          <div
                            className={cn(
                              'w-20 h-20 rounded-lg overflow-hidden bg-white shadow-md border-2 border-white',
                              'transition-all duration-200',
                              'group-hover:shadow-lg group-hover:scale-110',
                              snapshot.isDragging && 'rotate-6 scale-125 shadow-xl'
                            )}
                          >
                            <img
                              src={outfitItem.clothingItem.imageUrl}
                              alt={outfitItem.clothingItem.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://via.placeholder.com/80x80/e5e7eb/9ca3af?text=${outfitItem.clothingItem.category.charAt(0).toUpperCase()}`;
                              }}
                            />
                          </div>

                          {/* Controls */}
                          <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleRemoveItem(outfitItem.clothingItem.id)}
                              className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-md"
                              title="Remove item"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>

                          {/* Drag Handle */}
                          <div
                            {...provided.dragHandleProps}
                            className="absolute -bottom-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <div className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing shadow-md">
                              <Move className="h-3 w-3" />
                            </div>
                          </div>

                          {/* Item Label */}
                          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                              {outfitItem.clothingItem.name}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>

      {/* Outfit Summary */}
      {currentOutfit.items.length > 0 && (
        <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
          <h3 className="text-sm font-medium text-gray-900 mb-2">
            Outfit Summary ({currentOutfit.items.length} items)
          </h3>
          <div className="flex flex-wrap gap-2">
            {currentOutfit.items.map((outfitItem) => (
              <div
                key={outfitItem.clothingItem.id}
                className="flex items-center space-x-2 bg-gray-50 px-3 py-1 rounded-full text-sm"
              >
                <div className="w-4 h-4 rounded-full overflow-hidden">
                  <img
                    src={outfitItem.clothingItem.imageUrl}
                    alt={outfitItem.clothingItem.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                <span className="text-gray-700">{outfitItem.clothingItem.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
