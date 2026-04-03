// src/components/PopupButton.js
//Main Entry Point

import React, { useState } from "react";
import PopupWidget from "./PopupWidget";

const PopupButton = ({
  buttonText = "Open Widget",
  buttonClassName = "",
  widgetTitle = "Widget",
  children,
  onOpen,
  onClose,
  ...popupProps
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    if (onOpen) onOpen();
  };

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  return (
    <>
      <button
        className={`popup-trigger-button ${buttonClassName}`}
        onClick={handleOpen}
      >
        {buttonText}
      </button>

      <PopupWidget
        isOpen={isOpen}
        onClose={handleClose}
        title={widgetTitle}
        {...popupProps}
      >
        {children}
      </PopupWidget>
    </>
  );
};

export default PopupButton;
