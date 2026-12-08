import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ImageLightboxProps {
  isOpen: boolean;
  src: string | null;
  title: string;
  caption: string;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  src,
  title,
  caption,
  onClose,
}) => {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && src && !dialog.open) {
      dialog.showModal();
    } else if ((!isOpen || !src) && dialog.open) {
      dialog.close();
    }
  }, [isOpen, src]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="backdrop:bg-[#10243D]/80 p-0 rounded-[2px] border border-[#E5E9EF] max-w-4xl w-[calc(100%-2rem)] m-auto bg-white text-[#202B38] shadow-2xl"
    >
      {src && (
        <div>
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E9EF] bg-[#F5F7FA]">
            <h3 className="font-heading text-sm sm:text-base font-bold text-[#142D4E] pr-4">
              {title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('Close image viewer', 'படத்தை மூடு')}
              className="p-1.5 text-[#657181] hover:text-[#142D4E] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-4 sm:p-6 bg-white flex justify-center">
            <img
              src={src}
              alt={title}
              className="max-h-[68dvh] w-auto object-contain border border-[#E5E9EF]"
            />
          </div>
          <div className="px-5 py-3.5 border-t border-[#E5E9EF] bg-[#F5F7FA] text-xs sm:text-sm text-[#657181]">
            {caption}
          </div>
        </div>
      )}
    </dialog>
  );
};
