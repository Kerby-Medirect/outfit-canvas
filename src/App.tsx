import { DragDropContext, type DropResult } from '@hello-pangea/dnd';
import { useStore } from './store/useStore';
import { Header } from './components/Header';
import { WeeklyCalendar } from './components/WeeklyCalendar';
import { WardrobeSidebar } from './components/WardrobeSidebar';
import { OutfitCanvas } from './components/OutfitCanvas';

function App() {
  const { 
    selectedDay, 
    addItemToOutfit, 

    removeItemFromOutfit 
  } = useStore();

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    // Handle dropping clothing item onto outfit canvas
    if (destination.droppableId === 'outfit-canvas') {
      const clothingItem = useStore.getState().items.find(item => item.id === draggableId);
      if (clothingItem) {
        // Calculate position based on drop location
        const position = {
          x: Math.random() * 200 + 50, // Random position within canvas
          y: Math.random() * 200 + 50
        };
        addItemToOutfit(selectedDay, clothingItem, position);
      }
    }

    // Handle removing item from outfit (drag to wardrobe)
    if (source.droppableId === 'outfit-canvas' && destination.droppableId === 'wardrobe') {
      removeItemFromOutfit(selectedDay, draggableId);
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)]">
          {/* Wardrobe Sidebar */}
          <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-gray-200 bg-white">
            <WardrobeSidebar />
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-h-0">
            {/* Weekly Calendar */}
            <div className="border-b border-gray-200 bg-white">
              <WeeklyCalendar />
            </div>

            {/* Outfit Canvas */}
            <div className="flex-1 p-3 lg:p-6">
              <OutfitCanvas />
            </div>
          </div>
        </div>
      </div>
    </DragDropContext>
  );
}

export default App;