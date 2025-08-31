import React from 'react';
import { useStore } from '../store/useStore';
import { DAYS_OF_WEEK, DAY_LABELS, type DayOfWeek } from '../types';
import { cn } from '../utils';

export const WeeklyCalendar: React.FC = () => {
  const { selectedDay, setSelectedDay, weeklyOutfits } = useStore();

  const handleDaySelect = (day: DayOfWeek) => {
    setSelectedDay(day);
  };

  return (
    <div className="p-3 lg:p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-2 sm:mb-0">Weekly Planner</h2>
        <div className="text-sm text-gray-500">
          Click a day to start planning your outfit
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {DAYS_OF_WEEK.map((day) => {
          const dayOutfit = weeklyOutfits[day];
          const hasOutfit = dayOutfit?.items.length > 0;
          const isSelected = selectedDay === day;

          return (
            <button
              key={day}
              onClick={() => handleDaySelect(day)}
              className={cn(
                'p-2 sm:p-3 lg:p-4 rounded-lg border-2 transition-all duration-200 text-center',
                'hover:shadow-md hover:scale-105',
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300',
                hasOutfit && !isSelected && 'border-green-300 bg-green-50'
              )}
            >
              <div className="text-xs sm:text-sm font-medium text-gray-900 mb-1 sm:mb-2">
                <span className="sm:hidden">{DAY_LABELS[day].slice(0, 3)}</span>
                <span className="hidden sm:inline">{DAY_LABELS[day]}</span>
              </div>
              
              <div className="flex flex-col items-center space-y-1">
                {hasOutfit ? (
                  <>
                    <div className="flex -space-x-1">
                      {dayOutfit.items.slice(0, 3).map((item, index) => (
                        <div
                          key={item.clothingItem.id}
                          className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs"
                          style={{ zIndex: index }}
                        >
                          <img
                            src={item.clothingItem.imageUrl}
                            alt={item.clothingItem.name}
                            className="w-full h-full rounded-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        </div>
                      ))}
                      {dayOutfit.items.length > 3 && (
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-gray-400 flex items-center justify-center text-xs text-white font-medium">
                          +{dayOutfit.items.length - 3}
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-green-600 font-medium">
                      {dayOutfit.items.length} item{dayOutfit.items.length !== 1 ? 's' : ''}
                    </div>
                  </>
                ) : (
                  <div className="text-xs text-gray-400">No outfit</div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
