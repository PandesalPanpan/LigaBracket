import type { RefObject } from 'react';
import Button from '../ui/Button';
import { exportAsPdf, exportAsPng } from '../../lib/exportBracket';

interface BracketExportControlsProps {
  targetRef: RefObject<HTMLElement>;
  filename: string;
}

export default function BracketExportControls({ targetRef, filename }: BracketExportControlsProps) {
  const handlePng = async () => {
    if (!targetRef.current) {
      return;
    }
    await exportAsPng(targetRef.current, filename);
  };

  const handlePdf = async () => {
    if (!targetRef.current) {
      return;
    }
    await exportAsPdf(targetRef.current, filename);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="ghost" size="sm" onClick={handlePng}>
        Export PNG
      </Button>
      <Button variant="ghost" size="sm" onClick={handlePdf}>
        Export PDF
      </Button>
    </div>
  );
}
