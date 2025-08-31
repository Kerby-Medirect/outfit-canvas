import React, { useRef } from 'react';
import { Shirt, Shuffle, Download, Upload } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatDayName } from '../utils';
import { exportOutfitAsImage, exportWeeklyOutfitsAsJSON, importWeeklyOutfitsFromJSON } from '../utils/export';

export const Header: React.FC = () => {
  const { selectedDay, generateRandomOutfit, clearDayOutfit, weeklyOutfits, importWeeklyOutfits } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRandomOutfit = () => {
    generateRandomOutfit(selectedDay);
  };

  const handleClearOutfit = () => {
    clearDayOutfit(selectedDay);
  };

  const handleExportOutfit = async () => {
    try {
      const canvasElement = document.querySelector('[data-testid="outfit-canvas"]') as HTMLElement;
      if (canvasElement) {
        await exportOutfitAsImage(canvasElement, selectedDay);
      } else {
        // Fallback: export as JSON
        exportWeeklyOutfitsAsJSON(weeklyOutfits);
      }
    } catch (error) {
      console.error('Export failed:', error);
      // Fallback: export as JSON
      exportWeeklyOutfitsAsJSON(weeklyOutfits);
    }
  };

  const handleImportOutfit = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const importedOutfits = await importWeeklyOutfitsFromJSON(file);
        importWeeklyOutfits(importedOutfits);
        alert('Outfits imported successfully!');
      } catch (error) {
        console.error('Import failed:', error);
        alert('Failed to import outfits. Please check the file format.');
      }
    }
    // Reset the input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 lg:space-x-3">
          <div className="flex items-center space-x-2">
            <Shirt className="h-6 w-6 lg:h-8 lg:w-8 text-blue-600" />
            <h1 className="text-lg lg:text-2xl font-bold text-gray-900">Outfit Canvas</h1>
          </div>
          <div className="hidden sm:block text-sm text-gray-500">
            Planning for {formatDayName(selectedDay)}
          </div>
        </div>

        <div className="flex items-center space-x-2 lg:space-x-3">
          <button
            onClick={handleRandomOutfit}
            className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm lg:text-base"
          >
            <Shuffle className="h-4 w-4" />
            <span className="hidden sm:inline">Random Outfit</span>
            <span className="sm:hidden">Random</span>
          </button>

          <button
            onClick={handleClearOutfit}
            className="flex items-center space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm lg:text-base"
          >
            <span>Clear</span>
          </button>

          <div className="flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={handleExportOutfit}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Export outfit"
            >
              <Download className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>

            <button
              onClick={handleImportOutfit}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Import outfit"
            >
              <Upload className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Hidden file input for import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
    </header>
  );
};
