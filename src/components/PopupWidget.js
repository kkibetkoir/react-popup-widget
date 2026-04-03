// src/components/PopupWidget.js
import React, { useEffect, useRef } from "react";
import "../styles/popup.css";

const PopupWidget = ({
  isOpen,
  onClose,
  title = "Widget Title",
  children,
  position = "center",
  showCloseButton = true,
  closeOnOverlayClick = true,
  width = "500px",
  height = "auto",
}) => {
  const popupRef = useRef();

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`popup-overlay popup-${position}`}
      onClick={handleOverlayClick}
    >
      <div className="popup-container" style={{ width, height }}>
        <div className="popup-header">
          <h3 className="popup-title">{title}</h3>
          {showCloseButton && (
            <button className="popup-close-btn" onClick={onClose}>
              ×
            </button>
          )}
        </div>
        <div className="popup-content">{children}</div>
      </div>
    </div>
  );
};

export default PopupWidget;
