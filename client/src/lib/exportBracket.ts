import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

export async function exportAsPng(element: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await toPng(element, { backgroundColor: '#ffffff' });
  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = dataUrl;
  link.click();
}

export async function exportAsPdf(element: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await toPng(element, { backgroundColor: '#ffffff' });
  const img = new Image();
  img.src = dataUrl;
  await new Promise((resolve) => {
    img.onload = resolve;
  });

  const pdf = new jsPDF({
    orientation: img.width > img.height ? 'landscape' : 'portrait',
    unit: 'px',
    format: [img.width, img.height],
  });
  pdf.addImage(dataUrl, 'PNG', 0, 0, img.width, img.height);
  pdf.save(`${filename}.pdf`);
}
