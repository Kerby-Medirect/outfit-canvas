import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import JSZip from 'jszip';
import type { WeeklyOutfits, DayOfWeek } from '../types';

export const exportOutfitAsImage = async (canvasElement: HTMLElement, day: DayOfWeek): Promise<void> => {
  try {
    const canvas = await html2canvas(canvasElement, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      allowTaint: true,
    });

    const link = document.createElement('a');
    link.download = `${day}-outfit.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (error) {
    console.error('Error exporting outfit as image:', error);
    alert('Failed to export outfit as image. Please try again.');
  }
};

export const exportWeeklyOutfitsAsImages = async (weeklyOutfits: WeeklyOutfits): Promise<void> => {
  try {
    const zip = new JSZip();
    
    for (const [day, outfit] of Object.entries(weeklyOutfits)) {
      if (outfit.items.length > 0) {
        const canvasElement = document.querySelector(`[data-day="${day}"]`) as HTMLElement;
        if (canvasElement) {
          const canvas = await html2canvas(canvasElement, {
            backgroundColor: '#ffffff',
            scale: 2,
            useCORS: true,
            allowTaint: true,
          });
          
          const dataUrl = canvas.toDataURL('image/png');
          const base64Data = dataUrl.split(',')[1];
          zip.file(`${day}-outfit.png`, base64Data, { base64: true });
        }
      }
    }

    const content = await zip.generateAsync({ type: 'blob' });
    const link = document.createElement('a');
    link.download = 'weekly-outfits.zip';
    link.href = URL.createObjectURL(content);
    link.click();
  } catch (error) {
    console.error('Error exporting weekly outfits:', error);
    alert('Failed to export weekly outfits. Please try again.');
  }
};

export const exportOutfitAsPDF = async (canvasElement: HTMLElement, day: DayOfWeek): Promise<void> => {
  try {
    const canvas = await html2canvas(canvasElement, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      allowTaint: true,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    
    const imgWidth = 190;
    const pageHeight = pdf.internal.pageSize.height;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 10;

    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${day}-outfit.pdf`);
  } catch (error) {
    console.error('Error exporting outfit as PDF:', error);
    alert('Failed to export outfit as PDF. Please try again.');
  }
};

export const exportWeeklyOutfitsAsJSON = (weeklyOutfits: WeeklyOutfits): void => {
  try {
    const dataStr = JSON.stringify(weeklyOutfits, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.download = 'weekly-outfits.json';
    link.href = URL.createObjectURL(dataBlob);
    link.click();
  } catch (error) {
    console.error('Error exporting weekly outfits as JSON:', error);
    alert('Failed to export weekly outfits. Please try again.');
  }
};

export const importWeeklyOutfitsFromJSON = (file: File): Promise<WeeklyOutfits> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const result = e.target?.result as string;
        const weeklyOutfits = JSON.parse(result) as WeeklyOutfits;
        resolve(weeklyOutfits);
      } catch (error) {
        reject(new Error('Invalid JSON file format'));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsText(file);
  });
};
