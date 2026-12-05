import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({
  currentIndex,
  image,
  onClose,
  onNext,
  onPrevious,
  open,
  total,
}) {
  const dialogRef = useRef(null);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && image && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [image, open]);

  function handleKeyDown(event) {
    if (!image) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowRight' && total > 1) {
      event.preventDefault();
      onNext();
    } else if (event.key === 'ArrowLeft' && total > 1) {
      event.preventDefault();
      onPrevious();
    }
  }

  function handleTouchEnd(event) {
    if (touchStartXRef.current === null || total < 2) {
      return;
    }

    const distance = event.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(distance) < 48) {
      return;
    }

    if (distance < 0) {
      onNext();
    } else {
      onPrevious();
    }
  }

  return (
    <dialog
      aria-labelledby={image ? 'gallery-lightbox-title' : undefined}
      className="gallery-lightbox"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      onKeyDown={handleKeyDown}
      ref={dialogRef}
    >
      {image ? (
        <div className="gallery-lightbox__layout">
          <div className="gallery-lightbox__header">
            <h2 className="gallery-lightbox__title" id="gallery-lightbox-title">
              Photograph {currentIndex + 1} of {total}
            </h2>
            <button
              aria-label="Close photograph"
              className="gallery-lightbox__close"
              onClick={onClose}
              type="button"
            >
              <X aria-hidden="true" size={22} />
            </button>
          </div>
          <figure
            className="gallery-lightbox__figure"
            onTouchCancel={() => {
              touchStartXRef.current = null;
            }}
            onTouchEnd={handleTouchEnd}
            onTouchStart={(event) => {
              touchStartXRef.current = event.changedTouches[0].clientX;
            }}
          >
            <img
              alt={image.alt}
              decoding="async"
              height={image.height}
              sizes="(min-width: 1280px) 82vw, 94vw"
              src={image.src}
              srcSet={image.srcSet}
              width={image.width}
            />
            {image.caption ? <figcaption>{image.caption}</figcaption> : null}
          </figure>
          {total > 1 ? (
            <div aria-label="Photograph navigation" className="gallery-lightbox__controls">
              <button
                aria-label="Previous photograph"
                className="gallery-lightbox__control"
                onClick={onPrevious}
                type="button"
              >
                <ChevronLeft aria-hidden="true" size={20} />
                <span>Previous</span>
              </button>
              <button
                aria-label="Next photograph"
                className="gallery-lightbox__control"
                onClick={onNext}
                type="button"
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" size={20} />
              </button>
            </div>
          ) : (
            <div aria-live="polite" className="gallery-lightbox__controls">
              <p>Photograph {currentIndex + 1} of {total}</p>
            </div>
          )}
        </div>
      ) : null}
    </dialog>
  );
}
