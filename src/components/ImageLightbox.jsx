import React, { useCallback, useEffect, useRef, useState } from "react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

const ImageLightbox = ({ image, alt, onClose, lang }) => {
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStart = useRef(null);
  const stageRef = useRef(null);
  const closeBtnRef = useRef(null);
  const isTamil = lang === "ta";

  const changeZoom = useCallback((amount) => {
    setZoom((current) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(current + amount).toFixed(2)));
      if (next === MIN_ZOOM) setOffset({ x: 0, y: 0 });
      return next;
    });
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "+" || event.key === "=") changeZoom(0.25);
      if (event.key === "-") changeZoom(-0.25);
      if (event.key === "0") {
        setZoom(MIN_ZOOM);
        setOffset({ x: 0, y: 0 });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, changeZoom]);

  // Attach non-passive wheel listener so preventDefault works without browser warnings
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const handleWheel = (event) => {
      event.preventDefault();
      changeZoom(event.deltaY < 0 ? 0.2 : -0.2);
    };

    stageEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => stageEl.removeEventListener("wheel", handleWheel);
  }, [changeZoom]);

  const handlePointerDown = (event) => {
    if (zoom <= MIN_ZOOM) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { x: event.clientX - offset.x, y: event.clientY - offset.y };
  };

  const handlePointerMove = (event) => {
    if (!dragStart.current) return;
    setOffset({
      x: event.clientX - dragStart.current.x,
      y: event.clientY - dragStart.current.y,
    });
  };

  const handlePointerUp = () => {
    dragStart.current = null;
  };

  return (
    <div
      className="image-lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <div className="image-lightbox-content" onClick={(event) => event.stopPropagation()}>
        <div className="image-lightbox-toolbar">
          <span className="image-lightbox-title">{alt}</span>
          <div className="image-lightbox-controls">
            <button type="button" onClick={() => changeZoom(-0.25)} disabled={zoom <= MIN_ZOOM} aria-label={isTamil ? "பெரிதாக்கத்தை குறை" : "Zoom out"}>−</button>
            <span className="image-lightbox-zoom">{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={() => changeZoom(0.25)} disabled={zoom >= MAX_ZOOM} aria-label={isTamil ? "பெரிதாக்கு" : "Zoom in"}>+</button>
            <button type="button" onClick={() => { setZoom(MIN_ZOOM); setOffset({ x: 0, y: 0 }); }}>
              {isTamil ? "மீட்டமை" : "Reset"}
            </button>
            <button ref={closeBtnRef} type="button" onClick={onClose} aria-label={isTamil ? "மூடு" : "Close"}>×</button>
          </div>
        </div>
        <div className="image-lightbox-stage" ref={stageRef}>
          <img
            src={image}
            alt={alt}
            draggable="false"
            style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={zoom > MIN_ZOOM ? "zoomable" : ""}
          />
        </div>
        <p className="image-lightbox-hint">
          {isTamil ? "சக்கரத்தைப் பயன்படுத்தி பெரிதாக்கவும்; பெரிதாக்கியபின் இழுத்து நகர்த்தவும்" : "Scroll to zoom; drag the image when zoomed"}
        </p>
      </div>
    </div>
  );
};

export default ImageLightbox;
