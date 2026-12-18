import { SERVICE_PAGES } from '../data/storeData';

interface ServiceModalProps {
  pageKey: 'shipping' | 'warranty' | 'tracking' | 'privacy' | null;
  onClose: () => void;
}

export function ServiceModal({ pageKey, onClose }: ServiceModalProps) {
  if (!pageKey) return null;
  const page = SERVICE_PAGES[pageKey];
  if (!page) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg shadow-xl max-w-lg w-full p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-gutter-md border-b border-light-surface-container">
          <div>
            <h2 id="service-modal-title" className="font-headline text-title-lg text-light-primary">
              {page.title}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              {page.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="py-gutter-md flex flex-col gap-3">
          {page.body.map((paragraph, index) => (
            <p key={index} className="font-body text-body-md text-light-on-surface leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="pt-gutter-sm border-t border-light-surface-container flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
