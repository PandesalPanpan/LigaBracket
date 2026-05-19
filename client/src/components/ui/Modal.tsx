import { ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  title?: string;
  eyebrow?: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ isOpen, title, eyebrow, onClose, children }: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-fade-in">
      <div
        className="absolute inset-0 bg-ink/70 backdrop-blur-[1px]"
        onClick={onClose}
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(20,17,13,0.0), rgba(20,17,13,0.0) 6px, rgba(20,17,13,0.1) 6px, rgba(20,17,13,0.1) 7px)',
        }}
      />
      <div className="relative z-10 w-full max-w-lg bg-paper border border-ink shadow-ink-lg animate-rise">
        <div className="flex items-center justify-between border-b border-ink px-5 py-3 bg-ink text-paper">
          <div className="flex flex-col">
            {eyebrow ? <span className="font-mono text-[9px] tracking-wider2 uppercase text-paper/70">{eyebrow}</span> : null}
            {title ? <h3 className="font-display text-base uppercase tracking-cap text-paper">{title}</h3> : <span />}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="font-mono text-xs uppercase tracking-cap text-paper hover:text-vermilion transition-base"
          >
            [ Close &times; ]
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
